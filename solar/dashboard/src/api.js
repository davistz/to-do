import { useEffect, useState } from "react";
import { demoGet } from "./demo.js";
import { NoDataYet, staticGet } from "./static.js";

const REFRESH_MS = 60_000;

// Três fontes, escolhidas no build:
//   VITE_DATA_URL  arquivos JSON de `solar-collector snapshot` (página estática com dados reais);
//                  enquanto não houver nenhuma coleta, mostra a demonstração
//   VITE_DEMO      só dados fictícios gerados no navegador
//   (nenhuma)      API em /api
const STATIC = Boolean(import.meta.env.VITE_DATA_URL);
const DEMO = Boolean(import.meta.env.VITE_DEMO);

async function get(path, params) {
  if (STATIC) {
    try {
      return await staticGet(path, params);
    } catch (error) {
      if (!(error instanceof NoDataYet)) throw error;
      return demoGet(path, params);
    }
  }
  if (DEMO) return demoGet(path, params);
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value != null && value !== "") search.set(key, value);
  }
  const response = await fetch(`/api/${path}?${search}`);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || `Erro ${response.status} ao consultar a API`);
  }
  return response.json();
}

/**
 * Busca `path` com `params`, refaz a cada minuto e quando os parâmetros mudam.
 * Mantém o dado anterior na tela enquanto recarrega.
 */
export function useApi(path, params = {}) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const key = JSON.stringify(params);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      get(path, JSON.parse(key)).then(
        (data) => !cancelled && setState({ data, error: null, loading: false }),
        (error) => !cancelled && setState((prev) => ({ ...prev, error, loading: false }))
      );
    setState((prev) => ({ ...prev, loading: true }));
    load();
    const timer = setInterval(load, REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [path, key]);

  return state;
}
