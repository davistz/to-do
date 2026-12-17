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

  // Quanto custou o sistema (placas, inversor e instalação), em reais.
  // Usado para mostrar quanto do investimento já voltou e a previsão de quitação.
  systemCost: 12000,

  // Cidade usada para o clima (coordenadas do centro, não da casa).
  place: { name: "Barra dos Coqueiros", latitude: -10.905, longitude: -37.038, timezone: "America/Maceio" },

  // Casa do herói 3D (topo da página). Fica vazio para usar as medidas padrão, tiradas
  // do vídeo da casa; preencha só o que quiser mudar (o resto continua o padrão).
  // Campos principais (metros e graus):
  //   orientationDeg  rumo para onde a fachada olha: 0 norte, 90 leste, 180 sul, 270 oeste.
  //                   Acerta o lado de onde vem o Sol e as sombras. Ex.: orientationDeg: 135
  //   panels          placas no telhado: { rows: 2, cols: 3, panel: [1.13, 2.28], tiltDeg: 8,
  //                   roof: "rear" | "low" | "tall" }. Ex.: panels: { rows: 2, cols: 4 }
  //   tall / low      volume alto da esquerda e volume baixo da direita: { width, height, depth }
  //   carport         abertura da garagem: { width, height, depth }
  //   window          janela alta de vidro: { cols: 2, rows: 5, width, height }
  //   colors          cores em hexadecimal, ex.: colors: { stucco: "#e4ddd0", door: "#6b3a26" }
  //   camera          enquadramento inicial: { azimuthDeg, elevationDeg, fov }
  house: {},

  // Consumo aproximado de aparelhos comuns, em kWh por unidade.
  equivalents: [
    { icon: "❄️", per: 0.9, unit: ["hora", "horas"], label: "de ar-condicionado" },
    { icon: "🚿", per: 0.92, unit: ["banho quente", "banhos quentes"], label: "de 10 minutos" },
    { icon: "🧊", per: 1.3, unit: ["dia", "dias"], label: "de geladeira ligada" },
    { icon: "📺", per: 0.1, unit: ["hora", "horas"], label: "de TV" },
  ],
};
