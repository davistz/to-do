"""Configuração lida de variáveis de ambiente."""

from __future__ import annotations

import os
from dataclasses import dataclass
from zoneinfo import ZoneInfo

# A API oficial recusa mais de uma chamada a cada 5 min por endpoint.
MIN_INTERVAL_SECONDS = 60


class ConfigError(Exception):
    """Configuração ausente ou inválida."""


@dataclass(frozen=True)
class Config:
    auth: str  # "token" | "password"
    token: str
    username: str
    password: str
    server_url: str
    user_agent: str
    device_sn: str | None
    interval_seconds: int
    plant_tz: ZoneInfo
    database_url: str

    @classmethod
    def from_env(cls, env: dict[str, str] | None = None) -> Config:
        env = os.environ if env is None else env

        def get(name: str, default: str = "") -> str:
            return env.get(name, default).strip()

        auth = get("GROWATT_AUTH", "token").lower()
        if auth not in ("token", "password"):
            raise ConfigError("GROWATT_AUTH deve ser 'token' ou 'password'")
        if auth == "token" and not get("GROWATT_TOKEN"):
            raise ConfigError("GROWATT_TOKEN é obrigatório com GROWATT_AUTH=token")
        if auth == "password" and not (get("GROWATT_USERNAME") and get("GROWATT_PASSWORD")):
            raise ConfigError(
                "GROWATT_USERNAME e GROWATT_PASSWORD são obrigatórios com GROWATT_AUTH=password"
            )

        try:
            interval = int(get("COLLECT_INTERVAL_SECONDS", "300"))
        except ValueError as exc:
            raise ConfigError("COLLECT_INTERVAL_SECONDS deve ser um número inteiro") from exc
        if interval < MIN_INTERVAL_SECONDS:
            raise ConfigError(f"COLLECT_INTERVAL_SECONDS mínimo é {MIN_INTERVAL_SECONDS}")

        tz_name = get("PLANT_TZ", "America/Sao_Paulo")
        try:
            plant_tz = ZoneInfo(tz_name)
        except Exception as exc:
            raise ConfigError(f"PLANT_TZ inválido: {tz_name}") from exc

        server_url = get("GROWATT_SERVER_URL", "https://openapi.growatt.com/")
        if not server_url.endswith("/"):
            server_url += "/"

        return cls(
            auth=auth,
            token=get("GROWATT_TOKEN"),
            username=get("GROWATT_USERNAME"),
            password=get("GROWATT_PASSWORD"),
            server_url=server_url,
            user_agent=get("GROWATT_USER_AGENT", "solar-collector/0.1"),
            device_sn=get("GROWATT_DEVICE_SN") or None,
            interval_seconds=interval,
            plant_tz=plant_tz,
            database_url=get("DATABASE_URL"),
        )
