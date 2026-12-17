"""Converte a resposta crua da Growatt nas colunas da tabela `reading`.

Os nomes de campo variam entre API oficial, API do ShinePhone e família de
inversor, então cada coluna aceita uma lista de nomes candidatos. A resposta
completa também é gravada em `reading.raw`, o que permite reprocessar depois
se algum campo ficar de fora.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass
from datetime import date, datetime, timezone
from typing import Any
from zoneinfo import ZoneInfo

log = logging.getLogger(__name__)

# coluna -> nomes possíveis na resposta, em ordem de preferência
FIELDS: dict[str, tuple[str, ...]] = {
    "pac_w": ("pac", "pacToUser", "power"),
    "ppv_w": ("ppv", "ppvTotal", "pPv"),
    "vpv1_v": ("vpv1", "vPv1"),
    "ipv1_a": ("ipv1", "iPv1"),
    "ppv1_w": ("ppv1", "pPv1"),
    "vpv2_v": ("vpv2", "vPv2"),
    "ipv2_a": ("ipv2", "iPv2"),
    "ppv2_w": ("ppv2", "pPv2"),
    "vac_v": ("vac1", "vacr", "vacR", "vac"),
    "iac_a": ("iac1", "iacr", "iacR", "iac"),
    "fac_hz": ("fac", "fAc"),
    "e_today_kwh": ("eacToday", "eToday", "etoday", "powerToday"),
    "e_total_kwh": ("eacTotal", "eTotal", "etotal", "powerTotal"),
    "temp_c": ("temp1", "temperature", "temp"),
}
TIME_FIELDS = ("time", "lastUpdateTime", "last_update_time", "timeText")
TIME_FORMATS = ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d %H:%M")


@dataclass(frozen=True)
class Reading:
    device_sn: str
    ts: datetime  # com fuso
    local_date: date
    values: dict[str, float | None]
    status: int | None
    raw: dict[str, Any]


def _to_float(value: Any) -> float | None:
    if value is None or value == "" or isinstance(value, bool):
        return None
    try:
        # A nuvem devolve ruído de ponto flutuante (194.39999389648438).
        return round(float(value), 3)
    except (TypeError, ValueError):
        return None


def _first(raw: dict[str, Any], names: tuple[str, ...]) -> float | None:
    for name in names:
        value = _to_float(raw.get(name))
        if value is not None:
            return value
    return None


def _sample_time(raw: dict[str, Any], tz: ZoneInfo) -> datetime | None:
    for name in TIME_FIELDS:
        value = raw.get(name)
        if isinstance(value, str):
            for fmt in TIME_FORMATS:
                try:
                    return datetime.strptime(value.strip(), fmt).replace(tzinfo=tz)
                except ValueError:
                    continue
        elif isinstance(value, (int, float)) and value > 1e11:  # epoch em ms
            return datetime.fromtimestamp(value / 1000, tz=timezone.utc).astimezone(tz)
    return None


def normalize(
    device_sn: str, raw: dict[str, Any], tz: ZoneInfo, now: datetime | None = None
) -> Reading:
    """Monta um Reading a partir da resposta crua.

    Sem horário de amostra na resposta, usa o horário da coleta (arredondado
    ao minuto). Nesse caso a deduplicação deixa de funcionar, então avisa.
    """
    ts = _sample_time(raw, tz)
    if ts is None:
        now = now or datetime.now(tz=timezone.utc)
        ts = now.astimezone(tz).replace(second=0, microsecond=0)
        log.warning(
            "%s: resposta sem horário de amostra reconhecido; usando horário da coleta. "
            "Campos recebidos: %s",
            device_sn,
            sorted(raw),
        )

    status = _to_float(raw.get("status"))
    return Reading(
        device_sn=device_sn,
        ts=ts,
        local_date=ts.astimezone(tz).date(),
        values={column: _first(raw, names) for column, names in FIELDS.items()},
        status=int(status) if status is not None else None,
        raw=raw,
    )
