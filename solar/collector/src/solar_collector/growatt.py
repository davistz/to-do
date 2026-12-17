"""Acesso à nuvem Growatt, por token (API oficial V1) ou por login (API do ShinePhone).

As duas fontes expõem a mesma interface:
    discover() -> lista de inversores da conta
    latest(device) -> dicionário cru com a última amostra do inversor
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, datetime
from typing import Any, Protocol

import growattServer
from growattServer import Timespan
from growattServer.exceptions import GrowattV1ApiError, GrowattV1ApiErrorCode

from .config import Config

# Tipos de dispositivo que são inversores fotovoltaicos (o resto é datalogger,
# medidor, bateria...). A linha X2 (MIC/MIN TL-X2) aparece como "min"/"tlx".
TYPE_MIN = "min"
TYPE_INVERTER = "inverter"

_V1_TYPES = {1: TYPE_INVERTER, 4: "max", 7: TYPE_MIN}
_CLASSIC_TYPES = {"tlx": TYPE_MIN, "min": TYPE_MIN, "inverter": TYPE_INVERTER, "inv": TYPE_INVERTER}


class GrowattAuthError(Exception):
    """Credenciais recusadas. Não adianta tentar de novo sem corrigir."""


class RateLimited(Exception):
    """A nuvem pediu para esperar; a amostra será lida no próximo ciclo."""


class UnsupportedDevice(Exception):
    """Tipo de inversor que esta fonte não sabe ler."""


@dataclass(frozen=True)
class Device:
    sn: str
    device_type: str
    plant_id: str
    plant_name: str | None = None
    model: str | None = None


class Source(Protocol):
    def discover(self) -> list[Device]: ...

    def latest(self, device: Device) -> dict[str, Any]: ...


class TokenSource:
    """API oficial V1. Limite: uma chamada a cada 5 min por endpoint."""

    def __init__(self, token: str, server_url: str) -> None:
        self.api = growattServer.OpenApiV1(token=token)
        self.api.server_url = server_url
        self.api.api_url = f"{server_url}v1/"

    def _call(self, fn, *args):
        try:
            return fn(*args)
        except GrowattV1ApiError as exc:
            if exc.error_code == GrowattV1ApiErrorCode.RATE_LIMITED:
                raise RateLimited(exc.error_msg) from exc
            if exc.error_code == GrowattV1ApiErrorCode.NO_PRIVILEGE:
                raise GrowattAuthError(f"token sem permissão: {exc.error_msg}") from exc
            raise

    def discover(self) -> list[Device]:
        devices = []
        for plant in self._call(self.api.plant_list).get("plants", []):
            plant_id = plant["plant_id"]
            for dev in self._call(self.api.device_list, plant_id).get("devices", []):
                device_type = _V1_TYPES.get(dev.get("type"))
                if device_type is None:
                    continue
                devices.append(
                    Device(
                        sn=dev["device_sn"],
                        device_type=device_type,
                        plant_id=str(plant_id),
                        plant_name=plant.get("name"),
                        model=dev.get("model"),
                    )
                )
        return devices

    def latest(self, device: Device) -> dict[str, Any]:
        if device.device_type != TYPE_MIN:
            raise UnsupportedDevice(
                f"{device.sn}: tipo '{device.device_type}' não é lido pela API por token; "
                "use GROWATT_AUTH=password"
            )
        return self._call(self.api.min_energy, device.sn)


class PasswordSource:
    """API não oficial usada pelo app ShinePhone (usuário e senha).

    A sessão é reaproveitada entre ciclos: logins repetidos em sequência
    podem levar a Growatt a bloquear a conta.
    """

    def __init__(self, username: str, password: str, server_url: str, user_agent: str) -> None:
        # A Growatt responde 403 ao User-Agent padrão da biblioteca, então
        # o coletor se identifica com o seu próprio.
        self.api = growattServer.GrowattApi(agent_identifier=user_agent)
        self.api.server_url = server_url
        self._username = username
        self._password = password
        self._plants: list[dict[str, Any]] | None = None

    def _login(self) -> list[dict[str, Any]]:
        result = self.api.login(self._username, self._password)
        if not result.get("success"):
            self._plants = None
            raise GrowattAuthError(f"login recusado: {result.get('msg') or result.get('error')}")
        self._plants = result.get("data") or []
        return self._plants

    def _with_session(self, fn, *args):
        """Chama fn; se a sessão expirou, faz login uma vez e repete."""
        if self._plants is None:
            self._login()
            return fn(*args)
        try:
            return fn(*args)
        except (ValueError, KeyError):
            # Sessão expirada: a nuvem devolve a página de login em vez de JSON.
            self._login()
            return fn(*args)

    def discover(self) -> list[Device]:
        devices = []
        for plant in self._login():
            plant_id = str(plant["plantId"])
            for dev in self.api.device_list(plant_id):
                device_type = _CLASSIC_TYPES.get(str(dev.get("deviceType", "")).lower())
                if device_type is None:
                    continue
                devices.append(
                    Device(
                        sn=dev["deviceSn"],
                        device_type=device_type,
                        plant_id=plant_id,
                        plant_name=plant.get("plantName"),
                        model=dev.get("deviceModel") or dev.get("model"),
                    )
                )
        return devices

    def month_energy(self, device: Device, year: int, month: int) -> dict[str, float]:
        """Energia (kWh) de cada dia de um mês, por data ISO. Valor da usina inteira."""
        payload = self._with_session(
            self.api.plant_detail, device.plant_id, Timespan.month, datetime(year, month, 1)
        )
        energies = {}
        for day, value in (payload.get("data") or {}).items():
            try:
                energies[date(year, month, int(day)).isoformat()] = float(value)
            except (TypeError, ValueError):
                continue
        return energies

    def day_power(self, device: Device, day: date) -> tuple[dict[int, float], float | None]:
        """Curva de potência de um dia: {minuto do dia: W}, e a potência nominal do inversor."""
        if device.device_type != TYPE_MIN:
            raise UnsupportedDevice(f"{device.sn}: curva do dia só disponível para inversores MIN/TLX")
        payload = self._with_session(self.api.tlx_data, device.sn, datetime(day.year, day.month, day.day))
        points = {}
        for stamp, value in (payload.get("invPacData") or {}).items():
            try:
                clock = datetime.strptime(stamp, "%Y-%m-%d %H:%M")
                points[clock.hour * 60 + clock.minute] = round(float(value), 1)
            except (TypeError, ValueError):
                continue
        try:
            nominal = float(payload.get("nominalPower"))
        except (TypeError, ValueError):
            nominal = None
        return points, nominal

    def latest(self, device: Device) -> dict[str, Any]:
        if device.device_type == TYPE_MIN:
            payload = self._with_session(self.api.tlx_detail, device.sn)
        elif device.device_type == TYPE_INVERTER:
            payload = self._with_session(self.api.inverter_detail, device.sn)
        else:
            raise UnsupportedDevice(f"{device.sn}: tipo '{device.device_type}' não suportado")
        # tlx_detail embrulha a amostra em {"data": {...}}.
        data = payload.get("data") if isinstance(payload, dict) else None
        return data if isinstance(data, dict) else payload


def build_source(config: Config) -> Source:
    if config.auth == "token":
        return TokenSource(config.token, config.server_url)
    return PasswordSource(config.username, config.password, config.server_url, config.user_agent)
