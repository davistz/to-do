"""API somente leitura sobre as tabelas gravadas pelo coletor.

Todos os horários saem no fuso da usina (PLANT_TZ), já formatados, para o
dashboard não depender do fuso do navegador.
"""

from __future__ import annotations

import os
from datetime import date, datetime, timedelta, timezone
from typing import Any
from zoneinfo import ZoneInfo

import psycopg
from fastapi import FastAPI, HTTPException, Query
from psycopg.rows import dict_row

# Amostra mais velha que isto não conta como "gerando agora".
FRESH_SAMPLE = timedelta(minutes=15)
# Sem ciclo do coletor há mais tempo que isto, ele é considerado parado.
COLLECTOR_TIMEOUT = timedelta(minutes=20)


def create_app(database_url: str | None = None, plant_tz: str | None = None) -> FastAPI:
    database_url = database_url or os.environ.get("DATABASE_URL", "")
    tz = ZoneInfo(plant_tz or os.environ.get("PLANT_TZ", "America/Sao_Paulo"))
    app = FastAPI(title="Solar API", docs_url="/api/docs", openapi_url="/api/openapi.json")

    def query(sql: str, params: tuple = ()) -> list[dict[str, Any]]:
        with psycopg.connect(database_url, row_factory=dict_row) as conn:
            return conn.execute(sql, params).fetchall()

    def resolve_device(sn: str | None) -> dict[str, Any]:
        devices = query("SELECT sn, plant_name, device_type, model FROM device ORDER BY first_seen, sn")
        if not devices:
            raise HTTPException(404, "Nenhum inversor cadastrado ainda")
        if sn is None:
            return devices[0]
        for device in devices:
            if device["sn"] == sn:
                return device
        raise HTTPException(404, f"Inversor {sn} não encontrado")

    def local_today() -> date:
        return datetime.now(tz).date()

    @app.get("/api/health")
    def health() -> dict[str, str]:
        query("SELECT 1")
        return {"status": "ok"}

    @app.get("/api/devices")
    def devices() -> list[dict[str, Any]]:
        return query("SELECT sn, plant_name, device_type, model FROM device ORDER BY first_seen, sn")

    @app.get("/api/overview")
    def overview(device: str | None = None) -> dict[str, Any]:
        dev = resolve_device(device)
        sn = dev["sn"]
        now = datetime.now(timezone.utc)
        today = local_today()

        latest_rows = query(
            """
            SELECT ts, pac_w, ppv_w, vpv1_v, ipv1_a, vac_v, fac_hz, temp_c, e_total_kwh, status
            FROM reading WHERE device_sn = %s ORDER BY ts DESC LIMIT 1
            """,
            (sn,),
        )
        latest = latest_rows[0] if latest_rows else None

        today_rows = query(
            "SELECT energy_kwh, peak_pac_w FROM daily_energy WHERE device_sn = %s AND local_date = %s",
            (sn, today),
        )
        month_rows = query(
            """
            SELECT sum(energy_kwh) AS energy_kwh FROM daily_energy
            WHERE device_sn = %s AND local_date >= %s AND local_date <= %s
            """,
            (sn, today.replace(day=1), today),
        )
        run_rows = query("SELECT finished_at, ok, error FROM collector_run ORDER BY id DESC LIMIT 1")
        run = run_rows[0] if run_rows else None

        collector_ok = bool(run and run["ok"] and now - run["finished_at"] <= COLLECTOR_TIMEOUT)
        if latest is None:
            state = "no_data"
        elif not collector_ok:
            state = "collector_down"
        elif now - latest["ts"] <= FRESH_SAMPLE and (latest["pac_w"] or 0) > 0:
            state = "generating"
        else:
            state = "idle"

        return {
            "device": dev,
            "state": state,
            "today": today.isoformat(),
            "latest": latest
            and {
                **{k: v for k, v in latest.items() if k not in ("ts", "e_total_kwh")},
                "ts": latest["ts"].astimezone(tz).isoformat(),
            },
            "energy": {
                "today_kwh": today_rows[0]["energy_kwh"] if today_rows else None,
                "month_kwh": month_rows[0]["energy_kwh"],
                "total_kwh": latest and latest["e_total_kwh"],
            },
            "peak_today_w": today_rows[0]["peak_pac_w"] if today_rows else None,
            "collector": run
            and {
                "last_run_at": run["finished_at"].astimezone(tz).isoformat(),
                "ok": run["ok"],
                "error": run["error"],
            },
        }

    @app.get("/api/day")
    def day(device: str | None = None, date_: date | None = Query(None, alias="date")) -> dict[str, Any]:
        """Amostras de um dia: potência e grandezas da string."""
        sn = resolve_device(device)["sn"]
        day_ = date_ or local_today()
        rows = query(
            """
            SELECT ts, pac_w, ppv_w, vpv1_v, ipv1_a
            FROM reading WHERE device_sn = %s AND local_date = %s ORDER BY ts
            """,
            (sn, day_),
        )
        for row in rows:
            local = row.pop("ts").astimezone(tz)
            row["time"] = local.strftime("%H:%M")
            row["minute"] = local.hour * 60 + local.minute
        return {"date": day_.isoformat(), "points": rows}

    @app.get("/api/daily")
    def daily(device: str | None = None, days: int = Query(30, ge=1, le=366)) -> list[dict[str, Any]]:
        """Energia por dia nos últimos `days` dias; dias sem dados vêm com null."""
        sn = resolve_device(device)["sn"]
        today = local_today()
        return query(
            """
            SELECT d::date::text AS date, e.energy_kwh, e.peak_pac_w
            FROM generate_series(%s::date, %s::date, interval '1 day') AS d
            LEFT JOIN daily_energy e ON e.device_sn = %s AND e.local_date = d::date
            ORDER BY d
            """,
            (today - timedelta(days=days - 1), today, sn),
        )

    @app.get("/api/monthly")
    def monthly(device: str | None = None, months: int = Query(12, ge=1, le=120)) -> list[dict[str, Any]]:
        """Energia por mês nos últimos `months` meses; meses sem dados vêm com null."""
        sn = resolve_device(device)["sn"]
        this_month = local_today().replace(day=1)
        return query(
            """
            SELECT to_char(m, 'YYYY-MM') AS month, e.energy_kwh, e.days
            FROM generate_series(%s::date - make_interval(months => %s), %s::date, interval '1 month') AS m
            LEFT JOIN monthly_energy e ON e.device_sn = %s AND e.month = m::date
            ORDER BY m
            """,
            (this_month, months - 1, this_month, sn),
        )

    return app


app = create_app()
