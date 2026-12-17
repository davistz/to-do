import { useEffect, useState } from "react";
import { skyFromWeather, weatherFromOpenMeteo } from "./hero/model.js";
import { SETTINGS } from "./settings.js";

// A leitura da resposta (códigos da OMM, nível de sol, nuvens) é pura e mora em
// hero/model.js, onde tem testes; aqui fica só a busca.
export { skyFromWeather, weatherFromOpenMeteo };

/**
 * Clima atual e sol previsto para hoje na cidade configurada (Open-Meteo). Null se indisponível.
 * Campos: icon, text, temperature, sun {level, text} (cartão de clima) e
 * code (OMM), isDay, cover (0..1) (céu do herói 3D).
 */
export function useWeather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const { latitude, longitude, timezone } = SETTINGS.place;
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,weather_code,is_day,cloud_cover&daily=shortwave_radiation_sum` +
      `&timezone=${encodeURIComponent(timezone)}&forecast_days=1`;
    let cancelled = false;
    const load = () =>
      fetch(url)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
        .then((data) => !cancelled && setWeather(weatherFromOpenMeteo(data)))
        .catch(() => !cancelled && setWeather(null));
    load();
    const timer = setInterval(load, 15 * 60_000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  return weather;
}
