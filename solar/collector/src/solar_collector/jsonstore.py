"""Grava as amostras em arquivos JSON, sem banco.

Usado quando o coletor roda agendado no GitHub Actions e o dashboard é uma
página estática: o diretório é uma branch de dados do repositório, e a página
lê os arquivos direto dela.

    latest.json            inversor, última amostra, estado do coletor, potência nominal
    daily.json             {"AAAA-MM-DD": {"energy_kwh": ..., "peak_pac_w": ...}}
    days/AAAA-MM-DD.json   amostras do dia, no formato de GET /api/day
"""

from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from zoneinfo import ZoneInfo

from .growatt import Device
from .normalize import Reading

POINT_FIELDS = ("pac_w", "ppv_w", "vpv1_v", "ipv1_a")
LATEST_FIELDS = (*POINT_FIELDS, "vac_v", "fac_hz", "temp_c")


def _read(path: Path, default: Any) -> Any:
    try:
        return json.loads(path.read_text("utf-8"))
    except FileNotFoundError:
        return default


def _write(path: Path, data: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", "utf-8")


def _collector_status(tz: ZoneInfo, ok: bool, error: str | None, now: datetime | None) -> dict[str, Any]:
    now = (now or datetime.now(timezone.utc)).astimezone(tz)
    return {"last_run_at": now.isoformat(timespec="seconds"), "ok": ok, "error": error}


def store_reading(
    directory: Path, device: Device, reading: Reading, tz: ZoneInfo, now: datetime | None = None
) -> bool:
    """Acrescenta a amostra e atualiza os resumos. Devolve False se ela já existia."""
    local = reading.ts.astimezone(tz)
    day = reading.local_date.isoformat()
    minute = local.hour * 60 + local.minute

    day_path = directory / "days" / f"{day}.json"
    day_data = _read(day_path, {"date": day, "points": []})
    is_new = all(p["minute"] != minute for p in day_data["points"])
    if is_new:
        day_data["points"].append(
            {
                "time": local.strftime("%H:%M"),
                "minute": minute,
                **{f: reading.values[f] for f in POINT_FIELDS},
            }
        )
        day_data["points"].sort(key=lambda p: p["minute"])
        _write(day_path, day_data)

        daily_path = directory / "daily.json"
        daily = _read(daily_path, {})
        entry = daily.get(day, {"energy_kwh": None, "peak_pac_w": None})
        for key, value in (("energy_kwh", reading.values["e_today_kwh"]), ("peak_pac_w", reading.values["pac_w"])):
            if value is not None and (entry[key] is None or value > entry[key]):
                entry[key] = value
        daily[day] = entry
        _write(daily_path, dict(sorted(daily.items())))

    latest_path = directory / "latest.json"
    latest = _read(latest_path, {})
    sample_ts = local.isoformat(timespec="seconds")
    if is_new or latest.get("latest", {}).get("ts", "") <= sample_ts:
        latest["latest"] = {
            "ts": sample_ts,
            **{f: reading.values[f] for f in LATEST_FIELDS},
            "status": reading.status,
        }
        latest["total_kwh"] = reading.values["e_total_kwh"]
    # Os arquivos costumam ser públicos: nome da usina (em geral o do dono)
    # fica de fora e o número de série vai mascarado.
    latest["device"] = {
        "sn": f"…{device.sn[-4:]}",
        "plant_name": None,
        "device_type": device.device_type,
        "model": device.model,
    }
    latest["tz"] = tz.key
    latest["collector"] = _collector_status(tz, True, None, now)
    _write(latest_path, latest)
    return is_new


def store_failure(directory: Path, tz: ZoneInfo, error: str, now: datetime | None = None) -> None:
    """Registra que o ciclo falhou, preservando a última amostra conhecida."""
    latest_path = directory / "latest.json"
    latest = _read(latest_path, {})
    latest["tz"] = tz.key
    latest["collector"] = _collector_status(tz, False, error, now)
    _write(latest_path, latest)


def merge_daily_energy(directory: Path, energies: dict[str, float]) -> int:
    """Incorpora energia diária vinda do histórico da nuvem. Devolve quantos dias mudaram.

    Zeros são ignorados (dias antes da instalação) e um valor nunca diminui:
    o histórico e a última amostra do dia podem divergir por arredondamento.
    """
    daily_path = directory / "daily.json"
    daily = _read(daily_path, {})
    changed = 0
    for day, value in energies.items():
        if not value or value <= 0:
            continue
        entry = daily.setdefault(day, {"energy_kwh": None, "peak_pac_w": None})
        if entry["energy_kwh"] is None or value > entry["energy_kwh"]:
            entry["energy_kwh"] = value
            changed += 1
    if changed:
        _write(daily_path, dict(sorted(daily.items())))
    return changed


def merge_day_power(directory: Path, day: str, power: dict[int, float]) -> int:
    """Completa a curva do dia com os pontos de potência da nuvem (5 em 5 min).

    Só entra o trecho entre o primeiro e o último ponto com geração; minutos
    que já têm amostra completa ficam como estão. Devolve quantos pontos entraram.
    """
    lit = [minute for minute, watts in power.items() if watts > 0]
    if not lit:
        return 0
    day_path = directory / "days" / f"{day}.json"
    day_data = _read(day_path, {"date": day, "points": []})
    known = {p["minute"] for p in day_data["points"]}
    added = 0
    for minute in sorted(power):
        if minute in known or not min(lit) <= minute <= max(lit):
            continue
        day_data["points"].append(
            {
                "time": f"{minute // 60:02d}:{minute % 60:02d}",
                "minute": minute,
                **{f: None for f in POINT_FIELDS},
                "pac_w": power[minute],
            }
        )
        added += 1
    if added:
        day_data["points"].sort(key=lambda p: p["minute"])
        _write(day_path, day_data)

        daily_path = directory / "daily.json"
        daily = _read(daily_path, {})
        entry = daily.setdefault(day, {"energy_kwh": None, "peak_pac_w": None})
        peak = max(power.values())
        if entry["peak_pac_w"] is None or peak > entry["peak_pac_w"]:
            entry["peak_pac_w"] = peak
            _write(daily_path, dict(sorted(daily.items())))
    return added


def get_meta(directory: Path, key: str, default: Any = None) -> Any:
    return _read(directory / "latest.json", {}).get(key, default)


def set_meta(directory: Path, **values: Any) -> None:
    """Grava campos avulsos em latest.json (ex.: potência nominal, histórico importado)."""
    latest_path = directory / "latest.json"
    latest = _read(latest_path, {})
    if any(latest.get(k) != v for k, v in values.items()):
        latest.update(values)
        _write(latest_path, latest)
