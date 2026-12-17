/**
 * Ajustes da casa. Edite aqui e rode `npm run build:pages`.
 */
export const SETTINGS = {
  // Preço do kWh usado para converter energia em reais.
  // Energisa Sergipe, residencial B1, sem impostos, vigente desde 22/04/2026
  // (REH ANEEL 3.575/2026). O valor na fatura, com impostos, é maior:
  // troque pelo R$/kWh da sua conta para a estimativa ficar mais próxima.
  tariff: 0.755,
  tariffNote: "tarifa Energisa Sergipe de R$ 0,755 por kWh, sem impostos",

  // Cidade usada para o clima (coordenadas do centro, não da casa).
  place: { name: "Barra dos Coqueiros", latitude: -10.905, longitude: -37.038, timezone: "America/Maceio" },

  // Consumo aproximado de aparelhos comuns, em kWh por unidade.
  equivalents: [
    { icon: "❄️", per: 0.9, unit: ["hora", "horas"], label: "de ar-condicionado" },
    { icon: "🚿", per: 0.92, unit: ["banho quente", "banhos quentes"], label: "de 10 minutos" },
    { icon: "🧊", per: 1.3, unit: ["dia", "dias"], label: "de geladeira ligada" },
    { icon: "📺", per: 0.1, unit: ["hora", "horas"], label: "de TV" },
  ],
};
