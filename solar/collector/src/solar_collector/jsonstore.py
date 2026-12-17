"""Grava as amostras em arquivos JSON, sem banco.

Usado quando o coletor roda agendado no GitHub Actions e o dashboard é uma
página estática: o diretório é uma branch de dados do repositório, e a página
lê os arquivos direto dela.

    latest.json            inversor, última amostra e estado do coletor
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
