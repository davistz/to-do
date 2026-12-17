import json
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

from solar_collector import __main__ as cli
from solar_collector.config import Config
from solar_collector.growatt import Device
from solar_collector.jsonstore import (
    merge_daily_energy,
    merge_day_power,
    store_failure,
    store_reading,
)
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


def test_merge_daily_energy_fills_gaps_and_never_lowers(tmp_path):
    store_reading(tmp_path, DEVICE, reading("2026-11-17 12:00:00", 2000, 5.0), TZ, NOW)
    changed = merge_daily_energy(
        tmp_path, {"2026-11-15": 16.2, "2026-11-16": 0, "2026-11-17": 4.0, "2026-10-01": 0.0}
    )
    assert changed == 1
    daily = load(tmp_path / "daily.json")
    assert list(daily) == ["2026-11-15", "2026-11-17"]
    assert daily["2026-11-15"] == {"energy_kwh": 16.2, "peak_pac_w": None}
    assert daily["2026-11-17"]["energy_kwh"] == 5.0
    assert merge_daily_energy(tmp_path, {"2026-11-15": 16.2}) == 0


def test_merge_day_power_keeps_sampled_points_and_trims_night(tmp_path):
    store_reading(tmp_path, DEVICE, reading("2026-11-17 12:00:00", 2000, 5.0), TZ, NOW)
    power = {0: 0, 355: 0, 360: 120.0, 720: 1999.0, 725: 2600.0, 1080: 0, 1085: 40.0, 1090: 0, 1435: 0}

    assert merge_day_power(tmp_path, "2026-11-17", power) == 4
    points = load(tmp_path / "days/2026-11-17.json")["points"]
    assert [p["minute"] for p in points] == [360, 720, 725, 1080, 1085]
    assert points[1]["pac_w"] == 2000.0 and points[1]["vpv1_v"] == 300.0  # amostra completa preservada
    assert points[2] == {"time": "12:05", "minute": 725, "pac_w": 2600.0, "ppv_w": None, "vpv1_v": None, "ipv1_a": None}
    assert load(tmp_path / "daily.json")["2026-11-17"]["peak_pac_w"] == 2600.0
    assert merge_day_power(tmp_path, "2026-11-17", power) == 0
    assert merge_day_power(tmp_path, "2026-11-18", {0: 0, 5: 0}) == 0


class HistorySource(FakeSource):
    def __init__(self, sample, months):
        super().__init__(sample)
        self.months = months
        self.asked = []

    def month_energy(self, device, year, month):
        self.asked.append((year, month))
        return self.months.get((year, month), {})

    def day_power(self, device, day):
        return {600: 900.0, 605: 950.0}, 3000.0


def test_snapshot_imports_history_once(tmp_path, monkeypatch):
    today = datetime.now(TZ).date()
    prev = (today.year, today.month - 1) if today.month > 1 else (today.year - 1, 12)
    months = {
        (today.year, today.month): {today.replace(day=1).isoformat(): 3.3},
        prev: {f"{prev[0]:04d}-{prev[1]:02d}-10": 17.0},
    }
    source = HistorySource({"time": f"{today} 12:00:00", "pac": 1500, "eacToday": 4.0}, months)
    monkeypatch.setattr(cli, "build_source", lambda config: source)

    assert cli.cmd_snapshot(CONFIG, tmp_path) == 0
    daily = load(tmp_path / "daily.json")
    assert daily[f"{prev[0]:04d}-{prev[1]:02d}-10"]["energy_kwh"] == 17.0
    assert len(source.asked) == 3  # mês atual, anterior (com dados) e o seguinte (vazio, para)
    latest = load(tmp_path / "latest.json")
    assert latest["history_done"] is True and latest["capacity_w"] == 3000.0
    assert [p["minute"] for p in load(tmp_path / f"days/{today}.json")["points"]] == [600, 605, 720]

    source.asked.clear()
    assert cli.cmd_snapshot(CONFIG, tmp_path) == 0
    assert source.asked == [(today.year, today.month)]


def test_snapshot_survives_history_failure(tmp_path, monkeypatch):
    class Broken(FakeSource):
        def month_energy(self, device, year, month):
            raise RuntimeError("fora do ar")

    monkeypatch.setattr(cli, "build_source", lambda config: Broken({"time": "2026-11-17 12:00:00", "pac": 1500}))
    assert cli.cmd_snapshot(CONFIG, tmp_path) == 0
    assert load(tmp_path / "latest.json")["collector"]["ok"] is True
