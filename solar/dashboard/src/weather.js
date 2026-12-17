import { useEffect, useState } from "react";
import { SETTINGS } from "./settings.js";

// Códigos de tempo da OMM, agrupados: [ícone de dia, ícone de noite, descrição]
function describe(code, isDay) {
  const pick = (day, night, text) => ({ icon: isDay ? day : night, text });
  if (code === 0) return pick("☀️", "🌙", isDay ? "Sol" : "Céu limpo");
  if (code <= 2) return pick("🌤️", "☁️", "Sol entre nuvens");
  if (code === 3) return pick("☁️", "☁️", "Nublado");
  if (code <= 48) return pick("🌫️", "🌫️", "Neblina");
  if (code <= 67 || (code >= 80 && code <= 82)) return pick("🌧️", "🌧️", "Chuva");
  if (code >= 95) return pick("⛈️", "⛈️", "Trovoada");
  return pick("☁️", "☁️", "Nublado");
}

/** Sol do dia em três níveis, pela radiação solar acumulada (kWh/m²). */
function sunLevel(kwhPerM2) {
  if (kwhPerM2 >= 5.5) return { level: 3, text: "forte" };
  if (kwhPerM2 >= 3.5) return { level: 2, text: "médio" };
  return { level: 1, text: "fraco" };
}

/** Clima atual e sol previsto para hoje na cidade configurada (Open-Meteo). Null se indisponível. */
export function useWeather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const { latitude, longitude, timezone } = SETTINGS.place;
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,weather_code,is_day&daily=shortwave_radiation_sum` +
      `&timezone=${encodeURIComponent(timezone)}&forecast_days=1`;
    let cancelled = false;
    const load = () =>
      fetch(url)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
        .then((data) => {
          if (cancelled) return;
          const megajoules = data.daily?.shortwave_radiation_sum?.[0];
          setWeather({
            ...describe(data.current.weather_code, data.current.is_day === 1),
            temperature: Math.round(data.current.temperature_2m),
            sun: megajoules == null ? null : sunLevel(megajoules / 3.6),
          });
        })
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
