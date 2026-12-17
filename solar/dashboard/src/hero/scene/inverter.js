// Inversor de parede dentro da garagem (anchors.inverter, na parede esquerda), em escala de maquete.
//   - barra de 5 segmentos: acesos = ceil(share * 5), verdes, enquanto state.status === "generating"; parado fica
//     só o contorno escuro dos segmentos;
//   - collector_down: corpo acinzentado e um LED vermelho piscando (fixo com movimento reduzido/parado);
//   - "batimento": um anel que brilha com amostra fresca e apaga conforme state.sampleAgeMin chega a 30 min.
// Uma malha, um material (os LEDs são emissivos HDR escolhidos por aux.x no fragment shader). update() só escreve
// um uniform.
import * as THREE from "three";
import { GeoBuilder, makeStyledMaterial, clamp01, damp } from "./materials.js";

const W = 0.46;
const H = 0.64;
const D = 0.17;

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

export function buildInverter(ctx) {
  const object = new THREE.Group();
  object.name = "inverter";
  const anchors = ctx.anchors || {};
  const lot = ctx.lot;
  if (!isVec(anchors.inverter)) return { object, update() {}, setTheme() {}, dispose() {} };

  // referencial local: +Z sai da parede, +Y para cima
  const normal = isVec(anchors.inverterNormal) ? anchors.inverterNormal.clone() : lot && lot.rightDir ? lot.rightDir.clone() : new THREE.Vector3(1, 0, 0);
  normal.y = 0;
  if (normal.lengthSq() < 1e-6) normal.set(1, 0, 0);
  normal.normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(up, normal).normalize();
  object.position.copy(anchors.inverter);
  object.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, normal));

  const groundY = typeof anchors.groundY === "number" ? anchors.groundY : 0;
  const drop = Math.max(0.3, Math.min(2.2, anchors.inverter.y - groundY - 0.12)); // até perto do piso
  const rise = 1.05; // eletroduto que vem do telhado

  const gb = new GeoBuilder();
  const body = 0xeef0f1;
  const graphite = 0x30353b;
  const metal = 0x9aa0a6;
  // placa de fixação, corpo, tampa inferior e faixa superior
  gb.box(0, 0, 0.008, W + 0.05, H + 0.05, 0.016, 0x7d838a);
  gb.box(0, 0.02, 0.016 + (D - 0.016) / 2, W, H - 0.04, D - 0.016, body, { bottom: 0.86 });
  gb.box(0, -H / 2 + 0.11, D + 0.004, W - 0.05, 0.2, 0.012, graphite);
  gb.box(0, H / 2 - 0.045, D + 0.003, W - 0.05, 0.03, 0.008, graphite);
  // aletas do dissipador nas laterais
  for (let i = 0; i < 5; i++) {
    const y = -0.1 + i * 0.075;
    gb.box(-W / 2 - 0.012, y, D * 0.5, 0.024, 0.03, D * 0.6, metal);
    gb.box(W / 2 + 0.012, y, D * 0.5, 0.024, 0.03, D * 0.6, metal);
  }
  // janela escura do visor
  const zF = D + 0.002;
  gb.box(0, 0.1, zF, W - 0.07, 0.3, 0.006, 0x15181c);
  // barra de 5 segmentos (de baixo para cima), aux.x = 1..5
  const segW = 0.17;
  const segH = 0.04;
  const gap = 0.014;
  const barX = -0.085;
  const barY0 = 0.1 - (5 * segH + 4 * gap) / 2 + segH / 2;
  for (let i = 0; i < 5; i++) {
    gb.box(barX, barY0 + i * (segH + gap), zF + 0.006, segW, segH, 0.006, 0x1d2a22, { aux: [i + 1, 0, 0, 0] });
  }
  // anel do batimento (aux.x = 7) e LED de estado (aux.x = 6)
  {
    const cx = 0.105;
    const cy = 0.17;
    const ro = 0.058;
    const ri = 0.036;
    const z = zF + 0.007;
    const n = 20;
    const V = (r, a) => new THREE.Vector3(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z);
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 1) / n) * Math.PI * 2;
      gb.quad(V(ri, a0), V(ro, a0), V(ro, a1), V(ri, a1), 0x16262b, { aux: [7, 0, 0, 0] });
    }
    gb.box(cx, 0.03, zF + 0.006, 0.05, 0.05, 0.006, 0x2a1414, { aux: [6, 0, 0, 0] });
  }
  // chave seccionadora, prensa-cabos e eletrodutos (um sobe para o telhado, outro desce)
  const P = (x, y, z) => new THREE.Vector3(x, y, z);
  gb.tube(P(0.12, -H / 2 + 0.11, D + 0.01), P(0.12, -H / 2 + 0.11, D + 0.05), 0.04, 0.034, 12, 0xc8432b, { smooth: true });
  gb.tube(P(-0.12, -H / 2 - 0.05, 0.05), P(-0.12, -H / 2, 0.05), 0.03, 0.03, 8, graphite, { smooth: true });
  gb.tube(P(0.02, -H / 2 - 0.05, 0.05), P(0.02, -H / 2, 0.05), 0.03, 0.03, 8, graphite, { smooth: true });
  gb.tube(P(-0.12, -H / 2 - drop, 0.05), P(-0.12, -H / 2 - 0.04, 0.05), 0.019, 0.019, 8, metal, { smooth: true, caps: false });
  gb.tube(P(0.1, H / 2 - 0.02, 0.05), P(0.1, H / 2 + rise, 0.05), 0.019, 0.019, 8, metal, { smooth: true, caps: false });
  gb.box(0.1, H / 2 + 0.03, 0.045, 0.07, 0.05, 0.07, graphite);

  const U = { uInv: { value: new THREE.Vector4(0, 0, 0, 0) } }; // segmentos acesos, ganho do verde, vermelho, batimento
  const mat = makeStyledMaterial(
    ctx.uniforms,
    { roughness: 0.55, metalness: 0.05 },
    {
      key: "inverter",
      uniforms: U,
      fragmentPars: "uniform vec4 uInv;",
      color: /* glsl */ `diffuseColor.rgb = heroGrey(diffuseColor.rgb, uGrey * step(vAux.x, 0.5));`,
      emissive: /* glsl */ `
if (vAux.x > 0.5) {
  if (vAux.x < 5.5) {
    float on = step(vAux.x - 0.5, uInv.x);
    totalEmissiveRadiance += mix(vec3(0.004, 0.012, 0.007), vec3(0.12, 1.0, 0.3) * uInv.y, on);
  } else if (vAux.x < 6.5) {
    totalEmissiveRadiance += vec3(1.0, 0.07, 0.04) * uInv.z;
  } else {
    totalEmissiveRadiance += vec3(0.3, 0.85, 1.0) * uInv.w;
  }
}`,
    }
  );
  fixWinding(gb, 0);
  const mesh = new THREE.Mesh(gb.build(), mat);
  mesh.name = "inverter-body";
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  object.add(mesh);

  let gain = 0;
  let first = true;

  return {
    object,
    update(state, t, dt) {
      const motion = ctx.motion || "full";
      const status = state ? state.status : "no_data";
      const generating = status === "generating";
      const share = clamp01(state && state.share ? state.share : 0);
      const lit = generating && share > 0.001 ? Math.ceil(share * 5 - 1e-6) : 0;
      const target = lit > 0 ? 1 : 0;
      gain = first || motion !== "full" || !(dt > 0) ? target : damp(gain, target, 0.25, dt);
      first = false;

      // vermelho: pisca com movimento pleno, fixo caso contrário
      let red = 0;
      if (status === "collector_down") red = motion === "full" ? ((t * 1.15) % 1 < 0.55 ? 6 : 0.25) : 6;

      // batimento: amostra fresca brilha, some aos 30 min; com movimento pleno pulsa de leve (duas batidas)
      const age = state ? state.sampleAgeMin : null;
      const fresh = age === null || age === undefined || status === "no_data" ? 0 : 1 - clamp01(age / 30);
      let beat = fresh * 2.0;
      if (motion === "full" && fresh > 0) {
        const ph = (t * 0.8) % 1;
        const b1 = Math.exp(-ph * ph * 90);
        const b2 = Math.exp(-(ph - 0.22) * (ph - 0.22) * 140);
        beat = fresh * (1.2 + 2.6 * Math.max(b1, b2 * 0.7));
      }
      U.uInv.value.set(lit, 2.6 * gain, red, beat);
    },
    setTheme() {},
    dispose() {
      mesh.geometry.dispose();
      mat.dispose();
    },
  };
}
