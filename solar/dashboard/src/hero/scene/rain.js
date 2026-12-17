// Chuva: riscos instanciados que caem inclinados pelo vento + respingos no chão, tudo no vertex shader e numa
// única chamada de desenho. Só existe quando sky.rain > 0; a quantidade acompanha a intensidade e o tier
// (tierCfg.rainDrops). As gotas somem ao entrar no volume da casa (não chove dentro da garagem).
//
// Trovoada: o clarão em si é do engine (lighting.js escreve env.flash / uniforms.uFlash com pulsos determinísticos
// e nada sob movimento reduzido). Aqui ele vira imagem: um RAIO ramificado no céu atrás da ilha, aceso enquanto
// uFlash > 0, e os riscos de chuva que brilham junto.
//
// Cada gota percorre a altura da caixa um número INTEIRO de vezes por hora, então o laço de uTime (3600 s) fecha.
import * as THREE from "three";
import { clamp01, damp, hashSeed, mulberry32 } from "./materials.js";

const DEG = Math.PI / 180;
const isNum = (v) => typeof v === "number" && Number.isFinite(v);

/** Vento (x, z) no mundo: atravessa o quadro da câmera padrão, vindo do leste — igual a garden.js e clouds.js. */
function windVector(ctx) {
  const lot = ctx.lot;
  const cam = ctx.house && ctx.house.camera;
  const az = (cam && isNum(cam.azimuthDeg) ? cam.azimuthDeg : -33) * DEG;
  let x = 1;
  let z = 0;
  if (lot && lot.rightDir && lot.frontDir) {
    x = lot.rightDir.x * Math.cos(az) - lot.frontDir.x * Math.sin(az);
    z = lot.rightDir.z * Math.cos(az) - lot.frontDir.z * Math.sin(az);
  }
  if (x > 0) {
    x = -x;
    z = -z;
  }
  const len = Math.hypot(x, z) || 1;
  return [x / len, z / len];
}

const RAIN_VERT = /* glsl */ `
attribute vec4 aSeed;   // xy = posição 0..1 na caixa, z = fase, w = acaso
attribute float aKind;  // 0 = gota, 1 = respingo
uniform float uTime;
uniform vec3 uCentre;
uniform vec4 uFrame;    // xy = direita do lote (x, z), zw = frente do lote (x, z)
uniform vec4 uBox;      // x = meia largura, y = meia profundidade, z = base, w = topo
uniform vec4 uGround;   // x = x mínimo, y = x máximo, z = z mínimo, w = z máximo (lote + rua), referencial do lote
uniform vec4 uHouse;    // x0, z0, x1, z1 da casa (referencial do lote)
uniform vec4 uRoof;     // x = altura do volume baixo, y = do alto, z = x onde o alto acaba, w = z do fundo do alto
uniform vec4 uWind;     // xy = vento no referencial do lote, z = inclinação (tan), w = trovoada 0..1
uniform vec4 uView;     // x = altura do alvo em px, y = z do início da rua, z = y da rua, w = voltas por hora
varying vec2 vUv;
varying float vKind;
varying float vFade;

float rHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float roofAt(vec2 l) {
  return (l.x < uRoof.z && l.y > uRoof.w) ? uRoof.y : uRoof.x;
}
bool insideHouse(vec2 l) {
  return l.x > uHouse.x && l.x < uHouse.z && l.y > uHouse.y && l.y < uHouse.w;
}

void main() {
  vUv = uv;
  vKind = aKind;
  vFade = 1.0;
  vec3 right = vec3(uFrame.x, 0.0, uFrame.y);
  vec3 front = vec3(uFrame.z, 0.0, uFrame.w);
  vec3 world;
  if (aKind < 0.5) {
    // --- gota ---
    float H = uBox.w - uBox.z;
    float turns = floor(uView.w * (0.82 + 0.36 * aSeed.w) * (1.0 + 0.25 * uWind.w));
    float f = fract(aSeed.z + uTime * turns / 3600.0);
    float fallen = f * H;
    vec2 l = (aSeed.xy - 0.5) * 2.0 * uBox.xy + uWind.xy * (uWind.z * fallen);
    l = mod(l + uBox.xy, 2.0 * uBox.xy) - uBox.xy;
    float y = uBox.w - fallen;
    vec3 head = uCentre + right * l.x + front * l.y + vec3(0.0, y, 0.0);
    vec3 windW = right * uWind.x + front * uWind.y;
    vec3 dir = normalize(windW * uWind.z - vec3(0.0, 1.0, 0.0));
    float len = (0.42 + 0.42 * aSeed.w) * (1.0 + 0.35 * uWind.w);
    vec3 toCam = cameraPosition - head;
    float dist = length(toCam);
    vec3 side = normalize(cross(dir, toCam));
    // largura mínima de ~1,3 px para o risco não sumir nem cintilar
    float px = 2.0 * dist / (projectionMatrix[1][1] * uView.x);
    float w = max(0.011, px * 1.3);
    world = head - dir * (len * uv.y) + side * (w * (uv.x - 0.5));
    if (insideHouse(l) && y < roofAt(l) + 0.1) vFade = 0.0;
    // some suave no topo e na base da caixa
    vFade *= smoothstep(0.0, 0.06, f) * (1.0 - smoothstep(0.9, 1.0, f));
  } else {
    // --- respingo: anel que abre e some; a cada ciclo cai em outro lugar ---
    float period = 0.45 + 0.6 * aSeed.w;
    float c = uTime / period + aSeed.z * 7.0;
    float cyc = floor(c);
    float age = fract(c);
    vec2 r = vec2(rHash(vec2(cyc, aSeed.x * 91.7)), rHash(vec2(aSeed.y * 57.3, cyc)));
    vec2 l = vec2(mix(uGround.x, uGround.y, r.x), mix(uGround.z, uGround.w, r.y));
    float y = l.y > uView.y ? uView.z + 0.014 : 0.03;
    float s = 0.05 + 0.2 * age;
    world = uCentre + right * (l.x + (uv.x - 0.5) * s) + front * (l.y + (uv.y - 0.5) * s) + vec3(0.0, y, 0.0);
    vFade = insideHouse(l) ? 0.0 : (1.0 - age) * (1.0 - age) * step(age, 0.75);
  }
  if (vFade < 0.003) world = uCentre + vec3(0.0, -4000.0, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`;

const RAIN_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uAlpha;
uniform float uFlash;
varying vec2 vUv;
varying float vKind;
varying float vFade;
void main() {
  float a;
  if (vKind < 0.5) {
    float across = 1.0 - abs(vUv.x * 2.0 - 1.0);
    float along = smoothstep(1.0, 0.25, vUv.y) * smoothstep(0.0, 0.06, vUv.y);
    a = across * along;
  } else {
    float r = length(vUv * 2.0 - 1.0);
    a = smoothstep(0.55, 0.78, r) * (1.0 - smoothstep(0.82, 1.0, r)) * 0.9 + (1.0 - smoothstep(0.0, 0.3, r)) * 0.5;
  }
  a *= vFade * uAlpha;
  if (a < 0.004) discard;
  vec3 col = uColor * (1.0 + 2.2 * uFlash);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const BOLT_VERT = /* glsl */ `
attribute float aGlow;
varying float vGlow;
void main() {
  vGlow = aGlow;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
const BOLT_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uPower;
varying float vGlow;
void main() {
  gl_FragColor = vec4(uColor * (uPower * vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** Raio: fita quebrada de cima (0, 0) até embaixo (≈0, −1), com dois ou três ramos. Devolve posições e brilhos. */
function boltGeometry(rng, pos, glow) {
  const start = pos.length / 3;
  const ribbon = (pts, w0, w1, g) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const l = Math.hypot(dx, dy) || 1;
      const nx = -dy / l;
      const ny = dx / l;
      const wa = w0 + (w1 - w0) * (i / (pts.length - 1));
      const wb = w0 + (w1 - w0) * ((i + 1) / (pts.length - 1));
      // estica um pouco cada trecho para as juntas não abrirem
      const ex = (dx / l) * wb * 0.5;
      const ey = (dy / l) * wb * 0.5;
      const q = [
        [a[0] - nx * wa, a[1] - ny * wa],
        [a[0] + nx * wa, a[1] + ny * wa],
        [b[0] + nx * wb + ex, b[1] + ny * wb + ey],
        [b[0] - nx * wb + ex, b[1] - ny * wb + ey],
      ];
      for (const k of [0, 1, 2, 0, 2, 3]) {
        pos.push(q[k][0], q[k][1], 0);
        glow.push(g);
      }
    }
  };
  const main = [[0, 0]];
  const steps = 13;
  let x = 0;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    x += (rng() - 0.5) * 0.11 + (rng() < 0.25 ? (rng() - 0.5) * 0.14 : 0);
    x *= 0.94;
    main.push([x, -t]);
  }
  ribbon(main, 0.0075, 0.004, 1);
  const branches = 2 + (rng() < 0.5 ? 1 : 0);
  for (let b = 0; b < branches; b++) {
    const i0 = 2 + Math.floor(rng() * (steps - 6));
    const dir = rng() < 0.5 ? -1 : 1;
    const pts = [main[i0]];
    let bx = main[i0][0];
    let by = main[i0][1];
    const n = 4 + Math.floor(rng() * 3);
    for (let i = 0; i < n; i++) {
      bx += dir * (0.035 + 0.06 * rng());
      by -= 0.03 + 0.06 * rng();
      pts.push([bx, by]);
    }
    ribbon(pts, 0.004, 0.0012, 0.45);
  }
  return { start, count: pos.length / 3 - start };
}

/**
 * @param {object} ctx contexto dos builders (ver index.js)
 * @returns {{ object: THREE.Group, update: Function, resize: Function, dispose: Function }}
 */
export function buildRain(ctx) {
  const { anchors, uniforms } = ctx;
  const tierCfg = ctx.tierCfg || {};
  const detail = isNum(tierCfg.detail) ? tierCfg.detail : 1;
  const group = new THREE.Group();
  group.name = "rain";
  const rng = ctx.makeRng ? ctx.makeRng("rain") : mulberry32(hashSeed(ctx.seed || 1, "rain"));
  const lot = ctx.lot;
  const H = ctx.house || {};
  const W = H.lot && isNum(H.lot.width) ? H.lot.width : 10;
  const D = H.lot && isNum(H.lot.depth) ? H.lot.depth : 20;
  const tm = anchors.terrain || {};
  const mLeft = isNum(tm.left) ? tm.left : 1;
  const mRight = isNum(tm.right) ? tm.right : 1.4;
  const mBack = isNum(tm.back) ? tm.back : 0.8;
  const street = anchors.street && isNum(anchors.street.depth) ? anchors.street.depth : isNum(tm.front) ? tm.front : 3.2;
  const streetY = anchors.street && isNum(anchors.street.y) ? anchors.street.y : -0.08;
  const garden = H.lot && isNum(H.lot.garden) ? H.lot.garden : 4.6;
  const lowW = H.low && isNum(H.low.width) ? H.low.width : 4.6;
  const lowH = H.low && isNum(H.low.height) ? H.low.height : 3.7;
  const lowD = H.low && isNum(H.low.depth) ? H.low.depth : 12;
  const tallW = H.tall && isNum(H.tall.width) ? H.tall.width : 4.2;
  const tallH = H.tall && isNum(H.tall.height) ? H.tall.height : 5.7;
  const tallD = H.tall && isNum(H.tall.depth) ? H.tall.depth : 3.8;
  const side = H.tall && isNum(H.tall.slabSide) ? H.tall.slabSide : 0.5;
  const zF = D / 2 - garden;
  const xT1 = W / 2 - lowW;
  const xT0 = xT1 - tallW;

  const drops = Math.max(60, Math.round(isNum(tierCfg.rainDrops) ? tierCfg.rainDrops : 700));
  const splashEvery = detail >= 1 ? 5 : 0; // um respingo a cada 5 instâncias
  const total = drops + (splashEvery ? Math.floor(drops / (splashEvery - 1)) : 0);
  const aSeed = new Float32Array(total * 4);
  const aKind = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    aSeed.set([rng(), rng(), rng(), rng()], i * 4);
    aKind[i] = splashEvery && i % splashEvery === splashEvery - 1 ? 1 : 0;
  }
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(aSeed, 4));
  geo.setAttribute("aKind", new THREE.InstancedBufferAttribute(aKind, 1));
  geo.instanceCount = 0;

  const wind = windVector(ctx);
  const centre = new THREE.Vector3();
  let rx = 1;
  let rz = 0;
  let fx = 0;
  let fz = 1;
  if (lot && lot.centre) {
    centre.copy(lot.centre);
    rx = lot.rightDir.x;
    rz = lot.rightDir.z;
    fx = lot.frontDir.x;
    fz = lot.frontDir.z;
  }
  // caixa da chuva no referencial do lote: a ilha inteira com folga; a rua desloca o centro para a frente
  const hx = W / 2 + Math.max(mLeft, mRight) + 2.5;
  const hz = D / 2 + Math.max(mBack, street) + 2.5;
  const yBottom = -5.5;
  const yTop = 13.5;
  const boxH = yTop - yBottom;
  const fallSpeed = 9.5; // m/s
  const turns = Math.round((fallSpeed / boxH) * 3600);
  const U = {
    uTime: uniforms.uTime,
    uCentre: { value: centre },
    uFrame: { value: new THREE.Vector4(rx, rz, fx, fz) },
    uBox: { value: new THREE.Vector4(hx, hz, yBottom, yTop) },
    uGround: { value: new THREE.Vector4(-W / 2 - mLeft + 0.2, W / 2 + mRight - 0.2, -D / 2 - mBack + 0.2, D / 2 + street - 0.2) },
    uHouse: { value: new THREE.Vector4(xT0 - side, zF - lowD, W / 2, zF + 0.05) },
    uRoof: { value: new THREE.Vector4(lowH, tallH, xT1 + 0.4, zF - tallD) },
    // vento no referencial do lote
    uWind: { value: new THREE.Vector4(wind[0] * rx + wind[1] * rz, wind[0] * fx + wind[1] * fz, 0.2, 0) },
    uView: { value: new THREE.Vector4(600, D / 2, streetY, turns) },
    uColor: { value: new THREE.Color(0.8, 0.88, 1) },
    uAlpha: { value: 0.5 },
    uFlash: uniforms.uFlash,
  };
  const mat = new THREE.ShaderMaterial({
    name: "hero-rain",
    uniforms: U,
    vertexShader: RAIN_VERT,
    fragmentShader: RAIN_FRAG,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "rain-streaks";
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  mesh.visible = false;
  group.add(mesh);

  // --- raio -----------------------------------------------------------------------------------
  const boltPos = [];
  const boltGlow = [];
  const variants = [];
  for (let i = 0; i < 4; i++) variants.push(boltGeometry(rng, boltPos, boltGlow));
  const boltGeo = new THREE.BufferGeometry();
  boltGeo.setAttribute("position", new THREE.Float32BufferAttribute(boltPos, 3));
  boltGeo.setAttribute("aGlow", new THREE.Float32BufferAttribute(boltGlow, 1));
  const BU = { uColor: { value: new THREE.Color(0.72, 0.82, 1) }, uPower: { value: 0 } };
  const boltMat = new THREE.ShaderMaterial({
    name: "hero-lightning",
    uniforms: BU,
    vertexShader: BOLT_VERT,
    fragmentShader: BOLT_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  const bolt = new THREE.Mesh(boltGeo, boltMat);
  bolt.name = "rain-lightning";
  bolt.frustumCulled = false;
  bolt.visible = false;
  bolt.renderOrder = -900; // logo depois do céu, atrás de todo o resto transparente
  group.add(bolt);
  // onde cada raio cai (fração da meia largura visível) e de que altura parte: tabela semeada
  const strikes = [];
  for (let i = 0; i < 16; i++) strikes.push({ x: (rng() - 0.5) * 1.3, el: 30 + 10 * rng(), variant: Math.floor(rng() * variants.length) % variants.length });
  let strike = 0;
  let prevFlash = 0;
  let aspect = 1.6;
  let pxHeight = 600;
  const fwd = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const applyVariant = () => {
    const v = variants[strikes[strike % strikes.length].variant];
    boltGeo.setDrawRange(v.start, v.count);
  };
  applyVariant();

  let amount = -1;
  let stormK = 0;

  return {
    object: group,
    resize(w, h, dpr) {
      if (isNum(w) && isNum(h) && h > 0) aspect = w / h;
      if (isNum(h) && h > 0) pxHeight = h * (isNum(dpr) && dpr > 0 ? dpr : 1);
      U.uView.value.x = pxHeight;
    },
    update(state, t, dt) {
      const env = ctx.env;
      const s = state && state.sky ? state.sky : null;
      const known = !s || s.known !== false;
      const rain = env ? env.rain : known && s ? clamp01(s.rain || 0) : 0;
      const storm = env ? env.storm : known && s && s.storm ? 1 : 0;
      const snap = amount < 0 || !(dt > 0) || ctx.motion !== "full";
      amount = snap ? rain : damp(amount, rain, 0.8, dt);
      stormK = snap ? storm : damp(stormK, storm, 1.2, dt);

      const on = amount > 0.004;
      mesh.visible = on;
      if (on) {
        geo.instanceCount = Math.max(1, Math.min(total, Math.round(total * Math.pow(clamp01(amount * 1.15), 0.75))));
        U.uWind.value.z = 0.16 + 0.12 * amount + 0.3 * stormK;
        U.uWind.value.w = stormK;
        U.uAlpha.value = 0.3 + 0.3 * amount;
        if (env) {
          // cor do risco: o céu baixo rebatido na água (mais escuro à noite, puxado ao quente pelos LEDs)
          const h = env.skyHorizon;
          const k = 0.55 + 0.75 * env.day;
          const led = 0.2 * env.lights;
          U.uColor.value.setRGB(h.r * k + 0.1 + led, h.g * k + 0.11 + led * 0.72, h.b * k + 0.13 + led * 0.4);
        }
      }

      // raio: aparece com o clarão do engine (que já é zero sob movimento reduzido)
      const flash = ctx.motion === "full" ? (env ? env.flash : uniforms.uFlash.value) : 0;
      if (flash > 0.03 && ctx.camera) {
        if (prevFlash <= 0.03) {
          strike++;
          applyVariant();
        }
        const cam = ctx.camera;
        const st = strikes[strike % strikes.length];
        cam.getWorldDirection(fwd);
        const viewAz = Math.atan2(fwd.x, -fwd.z) / DEG;
        // meia largura visível da carta do céu em graus de azimute (ver sky.js)
        const halfAz = Math.min(115, aspect * 48);
        const dist = tmp.copy(cam.position).sub(centre).length() * 1.9;
        ctx.skyPoint(viewAz + st.x * halfAz * 0.78, st.el, dist, bolt.position);
        bolt.quaternion.copy(cam.quaternion);
        // altura do raio: de st.el até pouco acima do horizonte, na escala da carta (96° = altura do quadro)
        const frameH = 2 * dist * Math.tan((cam.fov * DEG) / 2);
        const size = ((st.el - 1.5) / 96) * frameH;
        bolt.scale.set(size, size, size);
        BU.uPower.value = 2.5 + 13 * flash;
        bolt.visible = true;
      } else {
        bolt.visible = false;
      }
      prevFlash = flash;
    },
    dispose() {
      geo.dispose();
      mat.dispose();
      boltGeo.dispose();
      boltMat.dispose();
    },
  };
}
