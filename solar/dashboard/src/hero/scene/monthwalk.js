// Caminhada do mês: ao longo de anchors.sidewalk (borda da rua em frente ao lote), um ladrilho por dia do mês
// com uma coluna de moedas de altura proporcional aos reais daquele dia (o melhor dia chega a ~0,46 m).
//   - dias futuros: só o ladrilho vazio;
//   - dia sem dado (reais === null): uma pegada pontilhada no ladrilho, sem coluna;
//   - hoje: ladrilho maior e aceso.
// Uma InstancedMesh (ladrilho + coluna + pontilhado na mesma geometria); a altura e os estados de cada dia vão num
// atributo por instância e a coluna é esticada no vertex shader. O atributo só é reescrito quando o mês muda.
import * as THREE from "three";
import { GeoBuilder, makeStyledMaterial } from "./materials.js";

const MAX_DAYS = 31;
// altura do melhor dia (m): baixa o bastante para ler como gráfico de pilhas na calçada, não como cerca
const MAX_H = 0.46;
const TILE_T = 0.03; // espessura do ladrilho
const COIN_STEP = 0.05; // espessura aparente de cada moeda da coluna (m)

const isVec = (v) => !!v && v.isVector3 === true;

/**
 * GeoBuilder.tube() emite a lateral com os triângulos virados para dentro (as tampas saem certas). Esta função
 * confere cada triângulo criado desde o vértice "from" contra a normal gravada e troca a ordem dos que estiverem
 * invertidos; se o tube() for corrigido um dia, ela simplesmente não troca nada.
 */
function fixWinding(gb, from) {
  const p = gb.pos;
  const n = gb.nor;
  const swap = (arr, size, i, j) => {
    for (let k = 0; k < size; k++) {
      const t = arr[i * size + k];
      arr[i * size + k] = arr[j * size + k];
      arr[j * size + k] = t;
    }
  };
  for (let i = from; i + 2 < gb.vertexCount; i += 3) {
    const ax = p[i * 3], ay = p[i * 3 + 1], az = p[i * 3 + 2];
    const ux = p[i * 3 + 3] - ax, uy = p[i * 3 + 4] - ay, uz = p[i * 3 + 5] - az;
    const vx = p[i * 3 + 6] - ax, vy = p[i * 3 + 7] - ay, vz = p[i * 3 + 8] - az;
    const fx = uy * vz - uz * vy, fy = uz * vx - ux * vz, fz = ux * vy - uy * vx;
    const nx = n[i * 3] + n[i * 3 + 3] + n[i * 3 + 6];
    const ny = n[i * 3 + 1] + n[i * 3 + 4] + n[i * 3 + 7];
    const nz = n[i * 3 + 2] + n[i * 3 + 5] + n[i * 3 + 8];
    if (fx * nx + fy * ny + fz * nz >= 0) continue;
    swap(gb.pos, 3, i + 1, i + 2);
    swap(gb.nor, 3, i + 1, i + 2);
    swap(gb.col, 3, i + 1, i + 2);
    swap(gb.uv, 2, i + 1, i + 2);
    swap(gb.aux, 4, i + 1, i + 2);
  }
}

// Trecho comum ao material visível e ao material de profundidade (sombra).
const VERT_PARS = /* glsl */ `
attribute vec4 aDay; // altura (m), hoje, futuro, sem dado
varying vec4 vDay;
`;
const VERT_BODY = /* glsl */ `
vDay = aDay;
if (aux.x > 0.5 && aux.x < 1.5) {
  // coluna: geometria de altura 1 a partir do topo do ladrilho
  float h = aDay.x;
  transformed.y = ${TILE_T.toFixed(3)} + (transformed.y - ${TILE_T.toFixed(3)}) * h;
  transformed *= step(0.004, h);
} else if (aux.x > 1.5) {
  transformed *= step(0.5, aDay.w);
} else {
  transformed.xz *= 1.0 + 0.32 * aDay.y;
  transformed.y *= 1.0 + 0.5 * aDay.y;
}
`;

export function buildMonthWalk(ctx) {
  const object = new THREE.Group();
  object.name = "monthwalk";
  const anchors = ctx.anchors || {};
  const sw = anchors.sidewalk;
  if (!sw || !isVec(sw.from) || !isVec(sw.to)) return { object, update() {}, setTheme() {}, dispose() {} };
  const low = ctx.tier === "low";

  const dir = new THREE.Vector3().subVectors(sw.to, sw.from);
  const length = dir.length();
  if (length < 0.5) return { object, update() {}, setTheme() {}, dispose() {} };
  dir.multiplyScalar(1 / length);
  const up = new THREE.Vector3(0, 1, 0);
  const front = new THREE.Vector3().crossVectors(dir, up).normalize(); // +Z local = para fora do lote
  const quat = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(dir, up, front));

  // tamanho do ladrilho para 31 dias caberem no trecho
  const pitchMax = length / MAX_DAYS;
  const tile = Math.min(0.3, pitchMax * 0.84);
  const colR = tile * 0.42;

  // --- geometria de um dia ------------------------------------------------------------------------
  const gb = new GeoBuilder();
  const stone = 0xd9d6cd;
  gb.box(0, TILE_T / 2, 0, tile, TILE_T, tile, stone, { skip: "b" });
  // coluna de altura 1: lateral (aux.y = 0) e tampa (aux.y = 1)
  const segs = low ? 10 : 16;
  const P = (y) => new THREE.Vector3(0, y, 0);
  gb.tube(P(TILE_T), P(TILE_T + 1), colR, colR, segs, 0xe2ae45, { smooth: true, caps: false, aux: [1, 0, 0, 0] });
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    gb.tri(
      P(TILE_T + 1),
      new THREE.Vector3(Math.cos(a1) * colR, TILE_T + 1, Math.sin(a1) * colR),
      new THREE.Vector3(Math.cos(a0) * colR, TILE_T + 1, Math.sin(a0) * colR),
      0xe2ae45,
      { aux: [1, 1, 0, 0] }
    );
  }
  // pegada pontilhada (dia sem dado): 8 pontos em círculo
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2;
    const s = tile * 0.1;
    gb.box(Math.cos(a) * colR, TILE_T + 0.004, Math.sin(a) * colR, s, 0.008, s, 0x565b61, { skip: "b", aux: [2, 0, 0, 0] });
  }
  fixWinding(gb, 0);
  const geo = gb.build();
  const dayAttr = new THREE.InstancedBufferAttribute(new Float32Array(MAX_DAYS * 4), 4);
  dayAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute("aDay", dayAttr);

  const mat = makeStyledMaterial(
    ctx.uniforms,
    { roughness: 0.42, metalness: 0.0 },
    {
      key: "monthwalk",
      clay: false,
      vertexPars: VERT_PARS,
      vertex: VERT_BODY,
      fragmentPars: "varying vec4 vDay;",
      color: /* glsl */ `
float mwCol = step(0.5, vAux.x) * step(vAux.x, 1.5);
if (mwCol > 0.5) {
  if (vAux.y > 0.5) {
    // tampa: moeda bimetálica vista de cima
    float rr = length(vHPos.xz) / ${colR.toFixed(4)};
    diffuseColor.rgb = mix(vec3(0.74, 0.76, 0.79), diffuseColor.rgb, step(0.6, rr));
    diffuseColor.rgb *= 1.0 - 0.3 * step(0.56, rr) * step(rr, 0.64);
  } else {
    // lateral: uma risca por moeda empilhada
    float hh = (vHPos.y - ${TILE_T.toFixed(3)}) * vDay.x / ${COIN_STEP.toFixed(3)};
    float line = smoothstep(0.0, 0.16, fract(hh)) * (1.0 - smoothstep(0.84, 1.0, fract(hh)));
    diffuseColor.rgb *= 0.62 + 0.38 * line;
  }
  diffuseColor.rgb *= 1.0 + 0.12 * vDay.y;
} else if (vAux.x < 0.5) {
  // ladrilho: futuro mais apagado, hoje dourado
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.7, 0.72, 0.76), vDay.z);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.36, 0.05), vDay.y);
}`,
      rough: /* glsl */ `roughnessFactor = mix(0.85, roughnessFactor, mwCol);`,
      // metalnessFactor só existe depois de metalnessmap_fragment, por isso entra no gancho "normal"
      normal: /* glsl */ `metalnessFactor = mix(0.0, 0.7, mwCol);`,
      emissive: /* glsl */ `
if (mwCol > 0.5) totalEmissiveRadiance += diffuseColor.rgb * (0.05 * uDay + 0.1 * uLights + vDay.y * (0.1 + 0.45 * uLights));
else if (vAux.x < 0.5) totalEmissiveRadiance += vec3(1.0, 0.62, 0.2) * (vDay.y * (0.12 + 2.9 * uLights)) + diffuseColor.rgb * (0.05 * uLights);`,
    }
  );

  // sombra: o mesmo esticamento da coluna no material de profundidade
  const depthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depthMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\nattribute vec4 aux;\n${VERT_PARS}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\n${VERT_BODY}`);
  };
  depthMat.customProgramCacheKey = () => "hero-monthwalk-depth";

  const mesh = new THREE.InstancedMesh(geo, mat, MAX_DAYS);
  mesh.name = "monthwalk-days";
  mesh.count = 0;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.customDepthMaterial = depthMat;
  mesh.frustumCulled = false;
  object.add(mesh);

  // --- dados ---------------------------------------------------------------------------------
  const m4 = new THREE.Matrix4();
  const pos = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);
  let lastSig = NaN;
  let lastN = -1;

  function layout(n) {
    // centrado no trecho, passo constante
    const pitch = Math.min(length / n, tile / 0.84);
    const start = (length - pitch * (n - 1)) / 2;
    for (let i = 0; i < n; i++) {
      pos.copy(sw.from).addScaledVector(dir, start + i * pitch);
      pos.y += 0.004;
      m4.compose(pos, quat, one);
      mesh.setMatrixAt(i, m4);
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
  }

  return {
    object,
    /** Para depuração e para o shell. */
    layout: { tile, columnRadius: colR, maxHeight: MAX_H },
    update(state) {
      const month = state && Array.isArray(state.month) ? state.month : null;
      const n = month ? Math.min(MAX_DAYS, month.length) : 0;
      const noData = !state || state.status === "no_data";
      const typical = state && state.reaisTypical > 0 ? state.reaisTypical : 0;
      // assinatura barata do mês (sem alocar) para só reescrever quando algo muda
      let sig = n * 7.13 + (noData ? 0.5 : 0) + typical * 0.37;
      let max = 0;
      for (let i = 0; i < n; i++) {
        const d = month[i];
        const r = d && typeof d.reais === "number" && d.reais > 0 ? d.reais : 0;
        if (r > max) max = r;
        sig += (i + 1) * (r * 1.618 + (d && d.reais === null ? 0.31 : 0) + (d && d.today ? 0.77 : 0) + (d && d.future ? 0.19 : 0));
      }
      if (sig === lastSig && n === lastN) return;
      lastSig = sig;
      if (n !== lastN) {
        layout(n);
        lastN = n;
      }
      mesh.visible = n > 0;
      // escala: o melhor dia do mês (ou um dia normal, se ainda for maior) vale MAX_H
      const scale = MAX_H / Math.max(max, typical, 1);
      const arr = dayAttr.array;
      for (let i = 0; i < n; i++) {
        const d = month[i] || {};
        const future = !!d.future;
        const has = !noData && !future && typeof d.reais === "number";
        const missing = !future && !has;
        arr[i * 4] = has ? Math.max(d.reais > 0 ? 0.012 : 0, d.reais * scale) : 0;
        arr[i * 4 + 1] = d.today ? 1 : 0;
        arr[i * 4 + 2] = future ? 1 : 0;
        arr[i * 4 + 3] = missing ? 1 : 0;
      }
      dayAttr.needsUpdate = true;
      if (ctx.requestShadowUpdate) ctx.requestShadowUpdate();
      if (ctx.requestRender) ctx.requestRender();
    },
    setTheme() {},
    dispose() {
      geo.dispose();
      mat.dispose();
      depthMat.dispose();
      mesh.dispose();
    },
  };
}
