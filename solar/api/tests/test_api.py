"""Testes da API contra um Postgres real. Requer TEST_DATABASE_URL (banco descartável)."""

import os
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

import psycopg
import pytest
from fastapi.testclient import TestClient
from psycopg.types.json import Jsonb

from solar_api.app import create_app
from solar_api.demo import seed

DATABASE_URL = os.environ.get("TEST_DATABASE_URL")
pytestmark = pytest.mark.skipif(not DATABASE_URL, reason="TEST_DATABASE_URL não definido")

SCHEMA = Path(__file__).parents[2] / "collector/src/solar_collector/schema.sql"
TZ = ZoneInfo("America/Sao_Paulo")


@pytest.fixture
def conn():
    with psycopg.connect(DATABASE_URL, autocommit=True) as conn:
        conn.execute("DROP SCHEMA public CASCADE; CREATE SCHEMA public")
        conn.execute(SCHEMA.read_text("utf-8"))
        yield conn


@pytest.fixture
def client(conn):
    return TestClient(create_app(DATABASE_URL, "America/Sao_Paulo"))


def add_device(conn, sn="SN1"):
    conn.execute(
        "INSERT INTO device (sn, plant_id, plant_name, device_type, model) VALUES (%s, '1', 'Casa', 'min', 'X2')",
        (sn,),
    )


def add_reading(conn, ts, pac, today_kwh, sn="SN1", total=100.0):
    conn.execute(
        """
        INSERT INTO reading (device_sn, ts, local_date, pac_w, vpv1_v, ipv1_a, e_today_kwh, e_total_kwh, raw)
        VALUES (%s, %s, %s, %s, 300, 5, %s, %s, %s)
        """,
        (sn, ts, ts.astimezone(TZ).date(), pac, today_kwh, total, Jsonb({})),
    )


def add_run(conn, ok=True, age=timedelta(0), error=None):
    at = datetime.now(timezone.utc) - age
    conn.execute(
        "INSERT INTO collector_run (started_at, finished_at, ok, error) VALUES (%s, %s, %s, %s)",
        (at, at, ok, error),
    )


def test_no_device_returns_404(client):
    assert client.get("/api/overview").status_code == 404
    assert client.get("/api/devices").json() == []


def test_overview_generating(client, conn):
    now = datetime.now(timezone.utc)
    add_device(conn)
    add_reading(conn, now - timedelta(minutes=10), 1500, 3.0)
    add_reading(conn, now - timedelta(minutes=5), 2000, 3.2, total=103.2)
    add_run(conn)

    body = client.get("/api/overview").json()
    assert body["state"] == "generating"
    assert body["device"]["sn"] == "SN1"
    assert body["latest"]["pac_w"] == 2000
    assert body["latest"]["vpv1_v"] == 300
    assert body["energy"]["total_kwh"] == pytest.approx(103.2)
    # perto da meia-noite local as duas amostras podem cair em dias diferentes
    if (now - timedelta(minutes=10)).astimezone(TZ).date() == now.astimezone(TZ).date():
        assert body["energy"]["today_kwh"] == pytest.approx(3.2)
        assert body["peak_today_w"] == 2000


@pytest.mark.parametrize(
    ("pac", "sample_age", "run_ok", "run_age", "expected"),
    [
        (0, timedelta(minutes=5), True, timedelta(0), "idle"),
        (2000, timedelta(hours=3), True, timedelta(0), "idle"),
        (2000, timedelta(minutes=5), False, timedelta(0), "collector_down"),
        (2000, timedelta(minutes=5), True, timedelta(hours=1), "collector_down"),
    ],
)
def test_overview_states(client, conn, pac, sample_age, run_ok, run_age, expected):
    add_device(conn)
    add_reading(conn, datetime.now(timezone.utc) - sample_age, pac, 1.0)
    add_run(conn, ok=run_ok, age=run_age, error=None if run_ok else "boom")

    assert client.get("/api/overview").json()["state"] == expected


def test_overview_without_readings(client, conn):
    add_device(conn)
    body = client.get("/api/overview").json()
    assert body["state"] == "no_data"
    assert body["latest"] is None
    assert body["collector"] is None


def test_day_returns_local_times_in_order(client, conn):
    add_device(conn)
    add_reading(conn, datetime(2026, 11, 17, 15, 5, tzinfo=timezone.utc), 2100, 5.2)
    add_reading(conn, datetime(2026, 11, 17, 15, 0, tzinfo=timezone.utc), 2000, 5.0)
    add_reading(conn, datetime(2026, 11, 18, 15, 0, tzinfo=timezone.utc), 900, 1.0)

    body = client.get("/api/day", params={"date": "2026-11-17"}).json()
    assert body["date"] == "2026-11-17"
    assert [(p["time"], p["minute"], p["pac_w"]) for p in body["points"]] == [
        ("12:00", 720, 2000),
        ("12:05", 725, 2100),
    ]
    assert client.get("/api/day", params={"date": "2026-11-16"}).json()["points"] == []
    assert client.get("/api/day", params={"date": "ontem"}).status_code == 422


def test_daily_fills_missing_days(client, conn):
    today = datetime.now(TZ).replace(hour=12, minute=0, second=0, microsecond=0)
    add_device(conn)
    add_reading(conn, today - timedelta(days=2), 1000, 7.5)
    add_reading(conn, today - timedelta(days=2, minutes=-5), 1200, 7.9)

    rows = client.get("/api/daily", params={"days": 3}).json()
    assert [r["date"] for r in rows] == [(today - timedelta(days=d)).date().isoformat() for d in (2, 1, 0)]
    assert rows[0]["energy_kwh"] == pytest.approx(7.9)
    assert rows[0]["peak_pac_w"] == 1200
    assert rows[1]["energy_kwh"] is None


def test_monthly_sums_days_and_filters_device(client, conn):
    today = datetime.now(TZ).replace(day=1, hour=12, minute=0, second=0, microsecond=0)
    add_device(conn)
    add_device(conn, "SN2")
    add_reading(conn, today, 1000, 4.0)
    add_reading(conn, today, 1000, 99.0, sn="SN2")

    rows = client.get("/api/monthly", params={"months": 2, "device": "SN1"}).json()
    assert len(rows) == 2
    assert rows[0]["energy_kwh"] is None
    assert rows[1]["month"] == today.strftime("%Y-%m")
    assert rows[1]["energy_kwh"] == pytest.approx(4.0)
    assert client.get("/api/monthly", params={"device": "NOPE"}).status_code == 404


def test_demo_seed_feeds_every_endpoint(client, conn):
    now = datetime.now(TZ).replace(hour=12, minute=2, second=0, microsecond=0)
    inserted = seed(DATABASE_URL, TZ, days=40, now=now)
    assert inserted > 40 * 70

    assert client.get("/api/overview").json()["energy"]["total_kwh"] > 1500
    day = client.get("/api/day").json()["points"]
    assert day[0]["time"] == "06:00" and day[-1]["time"] == "12:00"
    daily = client.get("/api/daily", params={"days": 30}).json()
    assert all(1 < r["energy_kwh"] < 30 for r in daily[:-1])
    assert len(client.get("/api/monthly").json()) == 12
