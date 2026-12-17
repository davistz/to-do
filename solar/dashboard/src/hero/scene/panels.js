// Módulos fotovoltaicos instanciados sobre o plano de montagem que a casa publica em ctx.anchors.roofPlane.
//
// Cada módulo é uma caixa fina; o desenho vem do shader: grade de células azul-escuras com barramentos,
// moldura de alumínio e fundo branco entre as células. Aparência por estado:
//   generating      "carga" emissiva que sobe de baixo para cima até state.share + brilho que varre o conjunto,
//                   e o vidro fica mais liso (reflete o Sol);
//   idle            fosco, sem emissão;
//   collector_down  cinza dessaturado;
//   no_data         só o contorno, em argila.
// O conjunto fica num grupo chamado "panels", em coordenadas de mundo (as âncoras já estão em mundo).
//
// Âncoras lidas: roofPlane { origin (centro do conjunto), uAxis, vAxis, normal, size [largura, comprimento] },
// panelLayout (opcional, de layoutPanels) e panelLegs (opcional: [{ top, bottom }] dos pés do suporte).
import * as THREE from "three";

/**
 * Distribui rows x cols módulos num retângulo de no máximo maxW x maxL metros. Se não couber na orientação
 * pedida, tenta a outra; se ainda assim não couber, encolhe o conjunto por igual.
 * Coordenadas (u, v) em metros a partir do CENTRO do conjunto (u para a direita, v subindo o plano).
 */
export function layoutPanels(cfg, maxW, maxL) {
  const c = cfg || {};
  const rows = Math.max(1, Math.round(c.rows || 2));
  const cols = Math.max(1, Math.round(c.cols || 3));
  const size = Array.isArray(c.panel) && c.panel.length >= 2 ? c.panel : [1.13, 2.28];
  const gap0 = typeof c.gap === "number" ? c.gap : 0.025;
  const limW = maxW > 0 ? maxW : Infinity;
  const limL = maxL > 0 ? maxL : Infinity;
  const fit = (portrait) => {
    const pw = portrait ? size[0] : size[1];
    const ph = portrait ? size[1] : size[0];
    const w = cols * pw + (cols - 1) * gap0;
    const h = rows * ph + (rows - 1) * gap0;
    return { portrait, pw, ph, scale: Math.min(1, limW / w, limL / h) };
  };
  let best = fit(c.portrait !== false);
  if (best.scale < 0.999) {
    const alt = fit(!best.portrait);
    if (alt.scale > best.scale + 1e-6) best = alt;
  }
  const s = Math.max(0.2, best.scale);
  const panelW = best.pw * s;
  const panelH = best.ph * s;
  const gap = gap0 * s;
  const width = cols * panelW + (cols - 1) * gap;
  const height = rows * panelH + (rows - 1) * gap;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      cells.push({
        u: -width / 2 + k * (panelW + gap) + panelW / 2,
        v: -height / 2 + r * (panelH + gap) + panelH / 2,
        row: r,
        col: k,
      });
    }
  }
  return { rows, cols, portrait: best.portrait, scale: s, panelW, panelH, gap, width, height, cells };
}

const PANEL_T = 0.04; // espessura do módulo
export const PANEL_LIFT = 0.07; // centro do módulo acima do plano de montagem (trilho por baixo)

const PANEL_FRAG_PARS = /* glsl */ `
uniform vec2 uPanelSize;
uniform vec2 uPanelCells;
uniform float uPanelFrame;
uniform float uPanelShare;
uniform float uPanelActive;
uniform float uPanelSweep;
uniform float uPanelPulse;
uniform float uPanelGrey;
uniform float uPanelClay;
uniform vec3 uPanelCell;
uniform vec3 uPanelLit;
uniform vec3 uPanelFrameCol;
uniform vec3 uPanelEnergy;
uniform vec3 uPanelClayCol;
varying vec4 vPanelCell;
varying vec3 vPanelPos;
varying float vPanelUp;
vec3 hPanelEmis;
float hPanelGloss;
float hPanelHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`;

const PANEL_FRAG_COLOR = /* glsl */ `
hPanelEmis = vec3(0.0);
hPanelGloss = 0.0;
{
  vec3 pCol = uPanelFrameCol;
  float pFrame = 1.0;
  float outline = 0.0;
  if (vPanelUp > 0.5) {
    vec2 puv = vec2(vPanelPos.x / uPanelSize.x + 0.5, 0.5 - vPanelPos.z / uPanelSize.y);
    vec2 m = vec2(uPanelFrame) / uPanelSize;
    vec2 inner = (puv - m) / (1.0 - 2.0 * m);
    vec2 ifw = fwidth(inner) * 0.75;
    vec2 ib = smoothstep(-ifw, ifw, inner) * smoothstep(-ifw, ifw, 1.0 - inner);
    float inside = ib.x * ib.y;
    pFrame = 1.0 - inside;

    vec2 cq = inner * uPanelCells;
    vec2 cf = fract(cq);
    vec2 cid = floor(cq);
    vec2 cfw = fwidth(cq);
    float gapW = 0.035;
    vec2 ce = smoothstep(vec2(gapW) - cfw, vec2(gapW) + cfw, cf) * smoothstep(vec2(gapW) - cfw, vec2(gapW) + cfw, 1.0 - cf);
    float fade = 1.0 - smoothstep(0.3, 0.8, max(cfw.x, cfw.y));
    float cellMask = mix(0.93, ce.x * ce.y, fade);
    // barramentos: três fios finos por célula, ao longo do comprimento
    float bb = abs(fract(cf.x * 3.0) - 0.5);
    float bus = (1.0 - smoothstep(0.03, 0.06 + cfw.x * 3.0, bb)) * fade;

    vec2 auv = vPanelCell.xy + puv * vPanelCell.zw; // 0..1 no conjunto inteiro
    float tone = 0.86 + 0.24 * hPanelHash(cid + vPanelCell.xy * 37.0);
    vec3 cell = uPanelCell * tone * mix(0.9, 1.15, puv.y);
    cell += vec3(0.55, 0.62, 0.72) * bus * 0.07;
    vec3 back = vec3(0.62, 0.66, 0.7);
    pCol = mix(back, cell, cellMask);

    // carga: enche de baixo para cima conforme a potência
    float lvl = uPanelShare;
    float fill = (1.0 - smoothstep(lvl - 0.02, lvl + 0.02, auv.y)) * uPanelActive;
    float pulse = 0.88 + 0.12 * sin(uPanelPulse + auv.x * 5.0 - auv.y * 8.0);
    pCol = mix(pCol, mix(pCol, uPanelLit, 0.22), fill * cellMask);
    hPanelEmis += uPanelLit * cellMask * fill * 0.3 * pulse;
    // frente da carga: uma linha clara de energia
    float front = exp(-pow((auv.y - lvl) / 0.022, 2.0)) * uPanelActive * smoothstep(0.0, 0.04, lvl) * (1.0 - smoothstep(0.965, 1.0, lvl));
    hPanelEmis += uPanelEnergy * front * 1.6;
    // brilho que varre o conjunto na diagonal
    float sp = uPanelSweep * 2.6 - 0.8;
    float sweep = exp(-pow((auv.x * 0.72 + auv.y * 0.45 - sp) / 0.08, 2.0));
    hPanelEmis += vec3(0.7, 0.88, 1.0) * sweep * uPanelActive * (0.18 + 0.5 * uPanelShare) * inside;
    hPanelGloss = inside * (0.35 + 0.65 * uPanelActive);
    pCol = mix(pCol, uPanelFrameCol, pFrame);
    // contorno para o modo sem dados
    vec2 ow = fwidth(puv) * 1.5 + m * 0.9;
    vec2 ob = smoothstep(vec2(0.0), ow, puv) * smoothstep(vec2(0.0), ow, 1.0 - puv);
    outline = 1.0 - ob.x * ob.y;
  }
  // collector_down: cinza, um pouco mais claro que o painel vivo
  float lum = dot(pCol, vec3(0.2126, 0.7152, 0.0722));
  vec3 grey = vec3(lum * 0.9 + 0.2);
  pCol = mix(pCol, mix(grey, uPanelFrameCol * 0.8, pFrame * 0.6), uPanelGrey);
  // no_data: argila com o contorno marcado
  vec3 clay = mix(uPanelClayCol, uPanelClayCol * 0.42, outline);
  pCol = mix(pCol, clay, uPanelClay);
  float live = (1.0 - uPanelClay) * (1.0 - uPanelGrey);
  hPanelEmis *= live;
  hPanelGloss *= live;
  diffuseColor.rgb = pCol;
}
`;

function emptyModule() {
  const object = new THREE.Group();
  object.name = "panels-noop";
  return { object, update() {}, setTheme() {}, dispose() {} };
}

export function buildPanels(ctx) {
  const anchors = ctx.anchors || {};
  // a casa (house.js) já constrói os módulos; uma segunda chamada com as mesmas âncoras não duplica nada
  if (anchors.panelsBuilt === true) return emptyModule();
  const plane = anchors.roofPlane;
  if (!plane || !plane.origin) return emptyModule();

  const group = new THREE.Group();
  group.name = "panels";
  const size = plane.size || [3.44, 4.59];
  const sw = Array.isArray(size) ? size[0] : size.x;
  const sl = Array.isArray(size) ? size[1] : size.y;
  const pl = anchors.panelLayout || layoutPanels(ctx.house && ctx.house.panels, sw, sl);
  const count = pl.cells.length;
  const palette = ctx.palette || {};
  const clayColor = ctx.uniforms && ctx.uniforms.uHouseClayColor ? ctx.uniforms.uHouseClayColor : { value: new THREE.Color(0xdcd0c0) };

  const cellSide = 0.19 * pl.scale;
  const uniforms = {
    uPanelSize: { value: new THREE.Vector2(pl.panelW, pl.panelH) },
    uPanelCells: {
      value: new THREE.Vector2(Math.max(2, Math.round(pl.panelW / cellSide)), Math.max(2, Math.round(pl.panelH / cellSide))),
    },
    uPanelFrame: { value: 0.035 * pl.scale },
    uPanelShare: { value: 0 },
    uPanelActive: { value: 0 },
    uPanelSweep: { value: 0 },
    uPanelPulse: { value: 0 },
    uPanelGrey: { value: 0 },
    uPanelClay: { value: 0 },
    uPanelCell: { value: new THREE.Color(palette.panelCell !== undefined ? palette.panelCell : 0x13254d) },
    uPanelLit: { value: new THREE.Color(palette.panelCellLit !== undefined ? palette.panelCellLit : 0x3d9bff) },
    uPanelFrameCol: { value: new THREE.Color(palette.panelFrame !== undefined ? palette.panelFrame : 0xd5dbe1) },
    uPanelEnergy: { value: new THREE.Color(palette.energyCore !== undefined ? palette.energyCore : 0xfff4c9) },
    uPanelClayCol: clayColor,
  };

  const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, metalness: 0 });
  material.customProgramCacheKey = () => "hero-panels-v2";
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nattribute vec4 aCell;\nvarying vec4 vPanelCell;\nvarying vec3 vPanelPos;\nvarying float vPanelUp;"
      )
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvPanelCell = aCell;\nvPanelPos = position;\nvPanelUp = normal.y;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\n" + PANEL_FRAG_PARS)
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + PANEL_FRAG_COLOR)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(0.6, 0.14, hPanelGloss);")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += hPanelEmis;");
  };

  // base do módulo: X = uAxis, Y = normal, Z = -vAxis (o comprimento do módulo corre ao longo de v)
  const xAxis = plane.uAxis.clone().normalize();
  const yAxis = plane.normal.clone().normalize();
  const zAxis = new THREE.Vector3().crossVectors(xAxis, yAxis).normalize();
  const basis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
  const vAxis = zAxis.clone().negate();
  const onPlane = (u, v, lift, target) =>
    target.copy(plane.origin).addScaledVector(xAxis, u).addScaledVector(vAxis, v).addScaledVector(yAxis, lift);

  const geo = new THREE.BoxGeometry(pl.panelW, PANEL_T * Math.max(0.6, pl.scale), pl.panelH);
  const cellAttr = new Float32Array(count * 4);
  const mesh = new THREE.InstancedMesh(geo, material, count);
  mesh.name = "panel-modules";
  const m4 = new THREE.Matrix4();
  const p = new THREE.Vector3();
  pl.cells.forEach((c, i) => {
    onPlane(c.u, c.v, PANEL_LIFT, p);
    m4.copy(basis).setPosition(p);
    mesh.setMatrixAt(i, m4);
    cellAttr[i * 4] = (c.u - pl.panelW / 2 + pl.width / 2) / pl.width;
    cellAttr[i * 4 + 1] = (c.v - pl.panelH / 2 + pl.height / 2) / pl.height;
    cellAttr[i * 4 + 2] = pl.panelW / pl.width;
    cellAttr[i * 4 + 3] = pl.panelH / pl.height;
  });
  geo.setAttribute("aCell", new THREE.InstancedBufferAttribute(cellAttr, 4));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  group.add(mesh);

  // estrutura: dois trilhos de alumínio por fileira e os pés do suporte (se a casa informou)
  const pos = [];
  const nor = [];
  const unit = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();
  const nm = new THREE.Matrix3();
  const vp = new THREE.Vector3();
  const vn = new THREE.Vector3();
  const addBox = (matrix) => {
    nm.getNormalMatrix(matrix);
    const ap = unit.attributes.position;
    const an = unit.attributes.normal;
    for (let i = 0; i < ap.count; i++) {
      vp.fromBufferAttribute(ap, i).applyMatrix4(matrix);
      vn.fromBufferAttribute(an, i).applyMatrix3(nm).normalize();
      pos.push(vp.x, vp.y, vp.z);
      nor.push(vn.x, vn.y, vn.z);
    }
  };
  const q = new THREE.Quaternion().setFromRotationMatrix(basis);
  const sc = new THREE.Vector3();
  for (let r = 0; r < pl.rows; r++) {
    for (const k of [0.22, 0.78]) {
      const v = -pl.height / 2 + r * (pl.panelH + pl.gap) + pl.panelH * k;
      onPlane(0, v, PANEL_LIFT - PANEL_T / 2 - 0.022, p);
      sc.set(pl.width + 0.12, 0.04, 0.045);
      m4.compose(p, q, sc);
      addBox(m4);
    }
  }
  const legs = Array.isArray(anchors.panelLegs) ? anchors.panelLegs : [];
  const qUp = new THREE.Quaternion();
  const mid = new THREE.Vector3();
  for (const leg of legs) {
    const len = leg.top.y - leg.bottom.y;
    if (!(len > 0.05)) continue;
    mid.copy(leg.top).add(leg.bottom).multiplyScalar(0.5);
    sc.set(0.045, len, 0.045);
    m4.compose(mid, qUp, sc);
    addBox(m4);
  }
  unit.dispose();
  const frameGeo = new THREE.BufferGeometry();
  frameGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  frameGeo.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xb9c0c6, roughness: 0.45, metalness: 0.2 });
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.name = "panel-rack";
  frame.castShadow = true;
  frame.receiveShadow = true;
  group.add(frame);

  let sweep = 0;
  let pulse = 0;
  let active = -1;
  let grey = 0;
  let clay = 0;

  return {
    object: group,
    uniforms,
    update(state, t, dt) {
      const status = state ? state.status : "idle";
      const gen = status === "generating" ? 1 : 0;
      const gTarget = status === "collector_down" ? 1 : 0;
      const cTarget = status === "no_data" ? 1 : 0;
      // transições suaves entre estados (instantâneas no primeiro quadro, sem dt ou com movimento reduzido)
      if (active < 0 || !(dt > 0) || ctx.motion !== "full") {
        active = gen;
        grey = gTarget;
        clay = cTarget;
      } else {
        const k = Math.min(1, dt * 3.5);
        active += (gen - active) * k;
        grey += (gTarget - grey) * k;
        clay += (cTarget - clay) * k;
      }
      const share = Math.min(1, Math.max(0, (state && state.share) || 0));
      uniforms.uPanelActive.value = active;
      uniforms.uPanelShare.value = share;
      uniforms.uPanelGrey.value = grey;
      uniforms.uPanelClay.value = clay;
      if (ctx.motion === "full" && dt > 0) {
        sweep = (sweep + dt * (0.045 + 0.11 * share)) % 1;
        pulse = (pulse + dt * 1.7) % (Math.PI * 2);
      } else {
        sweep = (t * 0.07) % 1;
        pulse = (t * 1.7) % (Math.PI * 2);
      }
      uniforms.uPanelSweep.value = sweep;
      uniforms.uPanelPulse.value = pulse;
    },
    setTheme() {},
    dispose() {
      geo.dispose();
      material.dispose();
      frameGeo.dispose();
      frameMat.dispose();
    },
  };
}
