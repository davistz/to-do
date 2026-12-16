"""Popula o banco com dados fictícios para ver o dashboard sem inversor.

    python -m solar_api.demo [dias]

Grava um inversor "DEMO0001" com amostras de 5 em 5 min. Não toca em dados
reais; para remover: DELETE FROM reading WHERE device_sn = 'DEMO0001';
DELETE FROM device WHERE sn = 'DEMO0001'.
"""

from __future__ import annotations

import math
import os
import random
import sys
from datetime import datetime, time, timedelta, timezone
from zoneinfo import ZoneInfo

import psycopg
from psycopg.types.json import Jsonb

SN = "DEMO0001"
PEAK_W = 3000.0


def seed(database_url: str, tz: ZoneInfo, days: int, now: datetime | None = None) -> int:
    now = (now or datetime.now(timezone.utc)).astimezone(tz)
    rng = random.Random(42)
    rows = []
    total_kwh = 1500.0
    for offset in range(days - 1, -1, -1):
        day = (now - timedelta(days=offset)).date()
        sky = rng.uniform(0.35, 1.0)  # nebulosidade do dia
        today_kwh = 0.0
        for step in range(6 * 12, 18 * 12 + 1):  # 06:00 às 18:00
            ts = datetime.combine(day, time(0), tz) + timedelta(minutes=5 * step)
            if ts > now:
                break
            sun = math.sin(math.pi * (step - 72) / 144)
            pac = max(0.0, PEAK_W * sky * sun**1.4 * rng.uniform(0.85, 1.0))
            today_kwh += pac / 1000 / 12
            vpv = 0.0 if pac == 0 else 290 + 40 * sun + rng.uniform(-4, 4)
            rows.append(
                (
                    SN, ts, day, round(pac, 1), round(pac * 1.03, 1),
                    round(vpv, 1), round(pac * 1.03 / vpv, 2) if vpv else 0.0,
                    round(220 + rng.uniform(-3, 3), 1), 60.0, round(30 + 20 * sun, 1),
                    round(today_kwh, 2), round(total_kwh + today_kwh, 1), 1 if pac else 0,
                    Jsonb({"demo": True}),
                )
            )
        total_kwh += today_kwh

    with psycopg.connect(database_url) as conn:
        conn.execute(
            """
            INSERT INTO device (sn, plant_id, plant_name, device_type, model)
            VALUES (%s, 'demo', 'Usina demo', 'min', 'MIN 3000TL-X2 (demo)')
            ON CONFLICT (sn) DO NOTHING
            """,
            (SN,),
        )
        conn.execute("DELETE FROM reading WHERE device_sn = %s", (SN,))
        with conn.cursor() as cur:
            cur.executemany(
                """
                INSERT INTO reading (device_sn, ts, local_date, pac_w, ppv_w, vpv1_v, ipv1_a,
                                     vac_v, fac_hz, temp_c, e_today_kwh, e_total_kwh, status, raw)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """,
                rows,
            )
        conn.execute(
            "INSERT INTO collector_run (started_at, ok, inserted) VALUES (now(), true, %s)", (len(rows),)
        )
    return len(rows)


if __name__ == "__main__":
    n_days = int(sys.argv[1]) if len(sys.argv) > 1 else 400
    zone = ZoneInfo(os.environ.get("PLANT_TZ", "America/Sao_Paulo"))
    print(f"{seed(os.environ['DATABASE_URL'], zone, n_days)} amostras demo gravadas")
