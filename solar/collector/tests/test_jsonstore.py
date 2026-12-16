import json
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

from solar_collector import __main__ as cli
from solar_collector.config import Config
from solar_collector.growatt import Device
from solar_collector.jsonstore import store_failure, store_reading
from solar_collector.normalize import normalize

TZ = ZoneInfo("America/Sao_Paulo")
DEVICE = Device(sn="ABC1234567", device_type="min", plant_id="42", plant_name="UFV - Fulano", model="X2")
NOW = datetime(2026, 11, 17, 15, 6, tzinfo=timezone.utc)


def reading(time, pac, today, total=100.0):
    raw = {"time": time, "pac": pac, "ppv": pac, "vpv1": 300, "ipv1": 5, "eacToday": today, "eacTotal": total}
    return normalize("SN1", raw, TZ)


def load(path):
    return json.loads(path.read_text("utf-8"))


def test_appends_deduplicates_and_summarises(tmp_path):
    assert store_reading(tmp_path, DEVICE, reading("2026-11-17 12:05:00", 2100, 5.2), TZ, NOW)
    assert store_reading(tmp_path, DEVICE, reading("2026-11-17 12:00:00", 2400, 5.0), TZ, NOW)
    assert not store_reading(tmp_path, DEVICE, reading("2026-11-17 12:05:00", 2100, 5.2), TZ, NOW)
    assert store_reading(tmp_path, DEVICE, reading("2026-11-18 07:00:00", 300, 0.1, 100.4), TZ, NOW)

    day = load(tmp_path / "days/2026-11-17.json")
    assert day["date"] == "2026-11-17"
    assert [(p["time"], p["minute"], p["pac_w"], p["vpv1_v"]) for p in day["points"]] == [
        ("12:00", 720, 2400.0, 300.0),
        ("12:05", 725, 2100.0, 300.0),
    ]
    assert load(tmp_path / "daily.json") == {
        "2026-11-17": {"energy_kwh": 5.2, "peak_pac_w": 2400.0},
        "2026-11-18": {"energy_kwh": 0.1, "peak_pac_w": 300.0},
    }
    latest = load(tmp_path / "latest.json")
    assert latest["latest"]["ts"] == "2026-11-18T07:00:00-03:00"
    assert latest["latest"]["pac_w"] == 300.0
    assert latest["total_kwh"] == 100.4
    assert latest["device"] == {"sn": "…4567", "plant_name": None, "device_type": "min", "model": "X2"}
    assert "Fulano" not in (tmp_path / "latest.json").read_text("utf-8")
    assert latest["tz"] == "America/Sao_Paulo"
    assert latest["collector"] == {"last_run_at": "2026-11-17T12:06:00-03:00", "ok": True, "error": None}


def test_failure_keeps_last_sample(tmp_path):
    store_reading(tmp_path, DEVICE, reading("2026-11-17 12:00:00", 2000, 5.0), TZ, NOW)
    store_failure(tmp_path, TZ, "ConnectionError", NOW)

    latest = load(tmp_path / "latest.json")
    assert latest["latest"]["pac_w"] == 2000.0
    assert latest["collector"]["ok"] is False
    assert latest["collector"]["error"] == "ConnectionError"


def test_failure_on_empty_directory(tmp_path):
    store_failure(tmp_path / "new", TZ, "GrowattAuthError", NOW)
    assert "latest" not in load(tmp_path / "new/latest.json")


class FakeSource:
    def __init__(self, sample):
        self.sample = sample

    def discover(self):
        return [DEVICE]

    def latest(self, device):
        if isinstance(self.sample, Exception):
            raise self.sample
        return self.sample


CONFIG = Config(
    auth="token", token="segredo", username="", password="", server_url="https://x/", user_agent="test",
    device_sn=None, interval_seconds=300, plant_tz=TZ, database_url="",
)


def test_snapshot_command_writes_files(tmp_path, monkeypatch):
    monkeypatch.setattr(cli, "build_source", lambda config: FakeSource({"time": "2026-11-17 12:00:00", "pac": 1500}))
    assert cli.cmd_snapshot(CONFIG, tmp_path) == 0
    assert load(tmp_path / "latest.json")["latest"]["pac_w"] == 1500.0


def test_snapshot_command_records_only_error_type(tmp_path, monkeypatch):
    monkeypatch.setattr(cli, "build_source", lambda config: FakeSource(RuntimeError("token=segredo recusado")))
    assert cli.cmd_snapshot(CONFIG, tmp_path) == 1
    text = (tmp_path / "latest.json").read_text("utf-8")
    assert load(tmp_path / "latest.json")["collector"]["error"] == "RuntimeError"
    assert "segredo" not in text
