"""Ciclo de coleta contra um Postgres real. Requer TEST_DATABASE_URL."""

import os
from zoneinfo import ZoneInfo

import pytest

from solar_collector import db
from solar_collector.__main__ import collect, select_devices
from solar_collector.config import Config
from solar_collector.growatt import Device, GrowattAuthError, RateLimited

DATABASE_URL = os.environ.get("TEST_DATABASE_URL")
pytestmark = pytest.mark.skipif(not DATABASE_URL, reason="TEST_DATABASE_URL não definido")

DEVICE = Device(sn="SN1", device_type="min", plant_id="42", plant_name="Casa", model="MIN 3000TL-X2")
OTHER = Device(sn="SN2", device_type="min", plant_id="42")


class FakeSource:
    def __init__(self, samples, devices=(DEVICE,)):
        self.samples = list(samples)
        self.devices = list(devices)

    def discover(self):
        return self.devices

    def latest(self, device):
        sample = self.samples.pop(0)
        if isinstance(sample, Exception):
            raise sample
        return sample


def make_config(device_sn=None):
    return Config(
        auth="token", token="t", username="", password="", server_url="https://x/", user_agent="test",
        device_sn=device_sn, interval_seconds=300,
        plant_tz=ZoneInfo("America/Sao_Paulo"), database_url=DATABASE_URL,
    )


@pytest.fixture
def conn():
    with db.connect(DATABASE_URL) as conn:
        conn.execute("DROP SCHEMA public CASCADE; CREATE SCHEMA public")
        db.apply_schema(conn)
        db.apply_schema(conn)  # idempotente
        db.upsert_device(conn, DEVICE)
        db.upsert_device(conn, OTHER)
        yield conn


def sample(time, pac, today):
    return {"time": time, "pac": pac, "vpv1": 300.0, "ipv1": 5.0, "eacToday": today, "status": 1}


def test_inserts_and_deduplicates_repeated_sample(conn):
    source = FakeSource([
        sample("2026-11-17 12:00:00", 2000, 5.0),
        sample("2026-11-17 12:00:00", 2000, 5.0),  # nuvem ainda sem amostra nova
        sample("2026-11-17 12:05:00", 2100, 5.2),
    ])
    for _ in range(3):
        collect(source, [DEVICE], conn, make_config())

    rows = conn.execute("SELECT pac_w, vpv1_v, raw->>'eacToday' FROM reading ORDER BY ts").fetchall()
    assert rows == [(2000.0, 300.0, "5.0"), (2100.0, 300.0, "5.2")]

    runs = conn.execute("SELECT ok, inserted, error FROM collector_run ORDER BY id").fetchall()
    assert runs == [(True, 1, None), (True, 0, None), (True, 1, None)]

    daily = conn.execute("SELECT local_date::text, energy_kwh, peak_pac_w, samples FROM daily_energy").fetchall()
    assert daily == [("2026-11-17", pytest.approx(5.2), 2100.0, 2)]
    monthly = conn.execute("SELECT month::text, energy_kwh, days FROM monthly_energy").fetchall()
    assert monthly == [("2026-11-01", pytest.approx(5.2), 1)]


def test_one_device_failing_does_not_block_the_other(conn):
    source = FakeSource([RateLimited("wait"), sample("2026-11-17 12:00:00", 2000, 5.0)])
    collect(source, [DEVICE, OTHER], conn, make_config())

    assert conn.execute("SELECT device_sn FROM reading").fetchall() == [("SN2",)]
    assert conn.execute("SELECT ok, inserted, error FROM collector_run").fetchall() == [
        (False, 1, "SN1: rate limited")
    ]


def test_auth_error_is_recorded_and_raised(conn):
    source = FakeSource([GrowattAuthError("login recusado")])
    with pytest.raises(GrowattAuthError):
        collect(source, [DEVICE], conn, make_config())

    assert conn.execute("SELECT ok, error FROM collector_run").fetchall() == [
        (False, "SN1: login recusado")
    ]


def test_select_devices_filters_by_serial():
    source = FakeSource([], devices=[DEVICE, OTHER])
    assert select_devices(source, make_config()) == [DEVICE, OTHER]
    assert select_devices(source, make_config(device_sn="SN2")) == [OTHER]
