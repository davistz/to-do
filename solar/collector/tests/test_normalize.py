from datetime import date, datetime, timezone
from zoneinfo import ZoneInfo

from solar_collector.normalize import normalize

TZ = ZoneInfo("America/Sao_Paulo")


def test_maps_official_api_fields():
    raw = {
        "time": "2026-11-17 12:35:10",
        "pac": 2143.5,
        "ppv": "2200.1",
        "vpv1": 310.2,
        "ipv1": 7.1,
        "ppv1": 2200.1,
        "vac1": 221.4,
        "iac1": 9.7,
        "fac": 60.01,
        "eacToday": 8.4,
        "eacTotal": 1532.9,
        "temp1": 41.3,
        "status": 1,
    }
    r = normalize("SN1", raw, TZ)

    assert r.ts == datetime(2026, 11, 17, 15, 35, 10, tzinfo=timezone.utc)
    assert r.local_date == date(2026, 11, 17)
    assert r.values["pac_w"] == 2143.5
    assert r.values["ppv_w"] == 2200.1
    assert r.values["vpv1_v"] == 310.2
    assert r.values["ipv1_a"] == 7.1
    assert r.values["vac_v"] == 221.4
    assert r.values["e_today_kwh"] == 8.4
    assert r.values["e_total_kwh"] == 1532.9
    assert r.values["vpv2_v"] is None
    assert r.status == 1
    assert r.raw is raw


def test_falls_back_to_alternative_names_and_ignores_blanks():
    raw = {"time": "2026-11-17 08:00", "pac": "", "power": 150, "vacr": 219.0, "eToday": "1.2"}
    r = normalize("SN1", raw, TZ)

    assert r.values["pac_w"] == 150
    assert r.values["vac_v"] == 219.0
    assert r.values["e_today_kwh"] == 1.2
    assert r.status is None


def test_local_date_follows_plant_timezone():
    # 23:30 em São Paulo já é dia seguinte em UTC
    r = normalize("SN1", {"time": "2026-11-17 23:30:00"}, TZ)
    assert r.ts.astimezone(timezone.utc).date() == date(2026, 11, 18)
    assert r.local_date == date(2026, 11, 17)


def test_epoch_millis_timestamp():
    r = normalize("SN1", {"time": 1795016110000}, TZ)
    assert r.ts == datetime.fromtimestamp(1795016110, tz=timezone.utc)


def test_missing_time_uses_collection_time(caplog):
    now = datetime(2026, 11, 17, 15, 35, 42, tzinfo=timezone.utc)
    r = normalize("SN1", {"pac": 10}, TZ, now=now)

    assert r.ts == datetime(2026, 11, 17, 15, 35, tzinfo=timezone.utc)
    assert "sem horário de amostra" in caplog.text


def test_rounds_float_noise_from_the_cloud():
    r = normalize("SN1", {"time": "2026-12-16 16:07:04", "pac": 194.39999389648438}, TZ)
    assert r.values["pac_w"] == 194.4
