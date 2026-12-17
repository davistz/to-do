"""Gravação em Postgres."""

from __future__ import annotations

from datetime import datetime
from importlib import resources

import psycopg
from psycopg.types.json import Jsonb

from .growatt import Device
from .normalize import FIELDS, Reading

_COLUMNS = tuple(FIELDS)
_INSERT_READING = f"""
    INSERT INTO reading (device_sn, ts, local_date, {", ".join(_COLUMNS)}, status, raw)
    VALUES (%s, %s, %s, {", ".join(["%s"] * len(_COLUMNS))}, %s, %s)
    ON CONFLICT (device_sn, ts) DO NOTHING
"""


def connect(database_url: str) -> psycopg.Connection:
    return psycopg.connect(database_url, autocommit=True)


def apply_schema(conn: psycopg.Connection) -> None:
    conn.execute(resources.files(__package__).joinpath("schema.sql").read_text("utf-8"))


def upsert_device(conn: psycopg.Connection, device: Device) -> None:
    conn.execute(
        """
        INSERT INTO device (sn, plant_id, plant_name, device_type, model)
        VALUES (%s, %s, %s, %s, %s)
        ON CONFLICT (sn) DO UPDATE SET
            plant_id = EXCLUDED.plant_id,
            plant_name = EXCLUDED.plant_name,
            device_type = EXCLUDED.device_type,
            model = COALESCE(EXCLUDED.model, device.model),
            last_seen = now()
        """,
        (device.sn, device.plant_id, device.plant_name, device.device_type, device.model),
    )


def insert_reading(conn: psycopg.Connection, reading: Reading) -> bool:
    """Grava a amostra. Devolve False se ela já existia."""
    cur = conn.execute(
        _INSERT_READING,
        (
            reading.device_sn,
            reading.ts,
            reading.local_date,
            *(reading.values[c] for c in _COLUMNS),
            reading.status,
            Jsonb(reading.raw),
        ),
    )
    return cur.rowcount == 1


def record_run(
    conn: psycopg.Connection, started_at: datetime, ok: bool, inserted: int, error: str | None
) -> None:
    conn.execute(
        "INSERT INTO collector_run (started_at, ok, inserted, error) VALUES (%s, %s, %s, %s)",
        (started_at, ok, inserted, error),
    )
