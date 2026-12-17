"""CLI do coletor.

    solar-collector discover   lista os inversores da conta e mostra uma amostra crua
    solar-collector once       faz uma coleta e sai (para cron)
    solar-collector run        coleta em laço, a cada COLLECT_INTERVAL_SECONDS
    solar-collector snapshot --dir DIR
                               faz uma coleta e grava em arquivos JSON, sem banco
                               (para rodar agendado no GitHub Actions)
"""

from __future__ import annotations

import argparse
import json
import logging
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import psycopg
import requests

from . import db, jsonstore
from .config import Config, ConfigError
from .growatt import Device, GrowattAuthError, RateLimited, Source, build_source
from .normalize import normalize

log = logging.getLogger("solar_collector")


def select_devices(source: Source, config: Config) -> list[Device]:
    devices = source.discover()
    if config.device_sn:
        devices = [d for d in devices if d.sn == config.device_sn]
    return devices


def collect(source: Source, devices: list[Device], conn: psycopg.Connection, config: Config) -> None:
    """Um ciclo: lê cada inversor, grava e registra o resultado em collector_run.

    A falha de um inversor não impede a leitura dos outros. Erro de
    credencial é propagado, porque repetir não resolve.
    """
    started_at = datetime.now(tz=timezone.utc)
    inserted = 0
    errors: list[str] = []

    for device in devices:
        try:
            raw = source.latest(device)
            reading = normalize(device.sn, raw, config.plant_tz)
            if db.insert_reading(conn, reading):
                inserted += 1
                log.info(
                    "%s %s pac=%s W, hoje=%s kWh",
                    device.sn,
                    reading.ts.isoformat(),
                    reading.values["pac_w"],
                    reading.values["e_today_kwh"],
                )
            else:
                log.info("%s sem amostra nova (última: %s)", device.sn, reading.ts.isoformat())
        except GrowattAuthError as exc:
            db.record_run(conn, started_at, False, inserted, f"{device.sn}: {exc}")
            raise
        except RateLimited as exc:
            log.warning("%s: limite de chamadas da Growatt atingido (%s)", device.sn, exc)
            errors.append(f"{device.sn}: rate limited")
        except Exception as exc:  # rede, resposta inesperada, banco
            log.exception("%s: falha na coleta", device.sn)
            errors.append(f"{device.sn}: {type(exc).__name__}: {exc}")

    db.record_run(conn, started_at, not errors, inserted, "; ".join(errors) or None)


def cmd_discover(config: Config) -> int:
    source = build_source(config)
    devices = source.discover()
    if not devices:
        print("Nenhum inversor encontrado nesta conta.")
        return 1
    for device in devices:
        print(
            f"\n== {device.sn}  tipo={device.device_type}  modelo={device.model}  "
            f"usina={device.plant_name} ({device.plant_id})"
        )
        try:
            raw = source.latest(device)
        except Exception as exc:
            print(f"   não foi possível ler a amostra: {type(exc).__name__}: {exc}")
            continue
        reading = normalize(device.sn, raw, config.plant_tz)
        print(f"   amostra de {reading.ts.isoformat()}")
        for column, value in reading.values.items():
            print(f"   {column:12} {value}")
        print("   resposta crua:")
        print(json.dumps(raw, indent=2, ensure_ascii=False, default=str))
    return 0


def cmd_collect(config: Config, loop: bool) -> int:
    if not config.database_url:
        raise ConfigError("DATABASE_URL é obrigatório")
    source = build_source(config)

    with db.connect(config.database_url) as conn:
        db.apply_schema(conn)
        devices = select_devices(source, config)
        if not devices:
            log.error("Nenhum inversor encontrado (GROWATT_DEVICE_SN=%s)", config.device_sn)
            return 1
        for device in devices:
            db.upsert_device(conn, device)
        log.info("Coletando %s", ", ".join(f"{d.sn} ({d.device_type})" for d in devices))

        if not loop:
            collect(source, devices, conn, config)
            return 0

        # A descoberta acabou de usar a API; espera um intervalo antes da
        # primeira leitura para não bater no limite de 5 min.
        while True:
            time.sleep(config.interval_seconds - time.time() % config.interval_seconds)
            collect(source, devices, conn, config)


MAX_HISTORY_MONTHS = 36


def update_history(source: Source, device: Device, directory: Path, config: Config) -> None:
    """Completa os arquivos com o que a nuvem guarda além da última amostra.

    A cada ciclo: energia dos dias do mês corrente e a curva de potência de
    hoje. Uma única vez: energia diária dos meses anteriores, voltando até
    achar um mês sem geração. Só fontes que oferecem esses dados (login).
    """
    month_energy = getattr(source, "month_energy", None)
    day_power = getattr(source, "day_power", None)
    today = datetime.now(config.plant_tz).date()

    if month_energy:
        jsonstore.merge_daily_energy(directory, month_energy(device, today.year, today.month))
        if not jsonstore.get_meta(directory, "history_done"):
            year, month, imported = today.year, today.month, 0
            for _ in range(MAX_HISTORY_MONTHS):
                year, month = (year, month - 1) if month > 1 else (year - 1, 12)
                changed = jsonstore.merge_daily_energy(directory, month_energy(device, year, month))
                if not changed:
                    break
                imported += changed
            jsonstore.set_meta(directory, history_done=True)
            log.info("Histórico importado: %d dias anteriores", imported)

    if day_power:
        power, nominal = day_power(device, today)
        added = jsonstore.merge_day_power(directory, today.isoformat(), power)
        if nominal:
            jsonstore.set_meta(directory, capacity_w=nominal)
        log.info("Curva de hoje: %d pontos novos", added)


def cmd_snapshot(config: Config, directory: Path) -> int:
    """Uma coleta gravada em JSON. Só o primeiro inversor (ou GROWATT_DEVICE_SN).

    O diretório costuma ser público, então o erro gravado nele é só o tipo
    da exceção; o detalhe fica no log.
    """
    try:
        source = build_source(config)
        devices = select_devices(source, config)
        if not devices:
            raise LookupError("nenhum inversor encontrado")
        if len(devices) > 1:
            log.warning("Vários inversores; gravando só %s", devices[0].sn)
        device = devices[0]
        reading = normalize(device.sn, source.latest(device), config.plant_tz)
    except Exception as exc:
        log.exception("Falha na coleta")
        jsonstore.store_failure(directory, config.plant_tz, type(exc).__name__)
        return 1

    if jsonstore.store_reading(directory, device, reading, config.plant_tz):
        log.info("%s %s pac=%s W", device.sn, reading.ts.isoformat(), reading.values["pac_w"])
    else:
        log.info("%s sem amostra nova (última: %s)", device.sn, reading.ts.isoformat())

    try:
        update_history(source, device, directory, config)
    except Exception:
        # O histórico é um complemento: a amostra já foi gravada.
        log.exception("Falha ao atualizar histórico")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="solar-collector", description=__doc__.splitlines()[0])
    parser.add_argument("command", choices=("discover", "once", "run", "snapshot"))
    parser.add_argument("--dir", type=Path, help="diretório de saída do comando snapshot")
    args = parser.parse_args(argv)

    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    try:
        config = Config.from_env()
        if args.command == "discover":
            return cmd_discover(config)
        if args.command == "snapshot":
            if args.dir is None:
                raise ConfigError("snapshot requer --dir")
            return cmd_snapshot(config, args.dir)
        return cmd_collect(config, loop=args.command == "run")
    except (ConfigError, GrowattAuthError) as exc:
        log.error("%s", exc)
        return 2
    except requests.RequestException as exc:
        log.error("Falha de rede ao falar com a Growatt: %s", exc)
        return 1
    except KeyboardInterrupt:
        return 130


if __name__ == "__main__":
    sys.exit(main())
