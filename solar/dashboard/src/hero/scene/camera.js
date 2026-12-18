// Câmera do herói: lente estreita (quase isométrica, cara de maquete), vista de três quartos pela frente-esquerda,
// enquadramento automático do lote inteiro em retrato e paisagem, órbita com limite e inércia, tweens e projeção
// de âncoras para os chips em HTML.
//
// Pose = { az, el, dist, fov, target }:
//   az    graus em relação à fachada: 0 = de frente (da rua), positivo = para a direita de quem olha da rua
//   el    graus acima do horizonte
//   dist  metros até o alvo; null/0 = automático (o lote inteiro cabe no quadro)
//   fov   campo de visão vertical em graus; null = o da casa
//   target  THREE.Vector3 no mundo; null = centro do enquadramento automático
import * as THREE from "three";
import { clamp01, damp, easeInOutCubic, lerp } from "./materials.js";

const DEG = Math.PI / 180;
export const ORBIT_LIMIT_DEG = 70;
const DEFAULT_POSE = { az: -34, el: 25, fov: 22 };

export function createCameraRig(opts) {
  const house = (opts && opts.house) || {};
  const hc = house.camera || {};
  const num = (v, d) => (typeof v === "number" && Number.isFinite(v) ? v : d);
  const base = {
    az: num(hc.azimuthDeg, DEFAULT_POSE.az),
    el: Math.min(80, Math.max(2, num(hc.elevationDeg, DEFAULT_POSE.el))),
    fov: Math.min(50, Math.max(8, num(hc.fov, DEFAULT_POSE.fov))),
    distScale: Math.min(2.5, Math.max(0.4, num(hc.distScale, 1))),
  };

  const camera = new THREE.PerspectiveCamera(base.fov, 1, 2, 4000);
  camera.name = "hero-camera";

  // referencial do lote
  const centre = new THREE.Vector3();
  const frontDir = new THREE.Vector3(0, 0, 1);
  const rightDir = new THREE.Vector3(1, 0, 0);
  // caixa de enquadramento (mundo): 8 cantos
  const corners = [];
  for (let i = 0; i < 8; i++) corners.push(new THREE.Vector3());
  const boxCentre = new THREE.Vector3(0, 2, 0);
  let hasBox = false;
  let padX = 0.05;
  let padY = 0.07;
  // folgas extras em cima e embaixo (fração do quadro), separadas para paisagem e retrato: os chips em HTML ficam
  // no topo (manchete, clima) e no rodapé (dinheiro, mês), então a maquete deve morar na faixa livre do meio
  const bias = { top: 0.2, bottom: 0.36, rock: 0.7, portraitTop: 0.2, portraitBottom: 0.34, portraitRock: 0.45 };
  let boxMinY = 0;

  let width = 1;
  let height = 1;

  // pose atual (resolvida) e tween
  const pose = { az: base.az, el: base.el, dist: null, fov: null, target: null };
  const from = { az: 0, el: 0, dist: 0, fov: 0, target: new THREE.Vector3() };
  const to = { az: base.az, el: base.el, dist: null, fov: null, target: null, hasTarget: false, auto: true };
  const toTarget = new THREE.Vector3();
  let tween = 1; // 0..1; 1 = parado
  let tweenDur = 0;
  // valores efetivos do último quadro
  const cur = { az: base.az, el: base.el, dist: 60, fov: base.fov, target: new THREE.Vector3(0, 2, 0) };
  let curValid = false;

  // órbita do usuário
  let orbitTarget = 0;
  let orbitOffset = 0;
  let orbitVel = 0;
  let pendingDelta = 0;
  let sinceDrag = 10;
  let dragStreak = 0;
  /** Velocidade máxima de arremesso da órbita (graus/s). */
  const MAX_THROW = 110;
  let dirty = true;

  const _w = new THREE.Vector3();
  const _u = new THREE.Vector3();
  const _v = new THREE.Vector3();
  const _h = new THREE.Vector3();
  const _q = new THREE.Vector3();
  const _fitTarget = new THREE.Vector3();
  /** Fator do azimute padrão em retrato (1 = igual à paisagem). */
  const PORTRAIT_AZ = 0.62;
  // pose base efetiva do último quadro (sem órbita nem respiração): é daqui que um tween parte
  let baseAzNow = base.az;
  let baseElNow = base.el;
  const _p = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0);
  let fitDist = 60;

  function viewBasis(azDeg, elDeg) {
    const a = azDeg * DEG;
    const e = elDeg * DEG;
    _h.copy(frontDir).multiplyScalar(Math.cos(a)).addScaledVector(rightDir, Math.sin(a));
    _w.copy(_h).multiplyScalar(Math.cos(e)).addScaledVector(UP, Math.sin(e)).normalize();
    _u.crossVectors(UP, _w).normalize();
    _v.crossVectors(_w, _u).normalize();
  }

  /**
   * Menor distância (e o alvo) em que os 8 cantos da caixa cabem no quadro, para a direção (az, el).
   * Forma fechada: para cada eixo de tela, o deslocamento do alvo e a distância saem dos extremos de a ± c·tan.
   * Resultado em fitDist e _fitTarget.
   */
  function computeFit(azDeg, elDeg, fovDeg, narrow) {
    viewBasis(azDeg, elDeg);
    if (!hasBox) {
      fitDist = 60;
      _fitTarget.copy(boxCentre);
      return;
    }
    const half = Math.tan((fovDeg * DEG) / 2);
    // tangentes efetivas de cima e de baixo (folga assimétrica); em retrato a rocha sob a ilha entra só em parte
    const tT = half * Math.max(0.3, 1 - padY - lerp(bias.top, bias.portraitTop, narrow));
    const tB = half * Math.max(0.3, 1 - padY - lerp(bias.bottom, bias.portraitBottom, narrow));
    const tx = half * (width / Math.max(1, height)) * (1 - padX);
    const lowY = boxMinY * lerp(bias.rock, bias.portraitRock, narrow);
    let r = -Infinity;
    let l = Infinity;
    let t = -Infinity;
    let b = Infinity;
    for (let i = 0; i < 8; i++) {
      _q.subVectors(corners[i], boxCentre);
      // cantos de baixo (índices com iy = 0) descem só até lowY
      if ((i & 2) === 0) _q.y += lowY - boxMinY;
      const a = _q.dot(_u);
      const bb = _q.dot(_v);
      const c = _q.dot(_w);
      r = Math.max(r, a + c * tx);
      l = Math.min(l, a - c * tx);
      t = Math.max(t, bb + c * tT);
      b = Math.min(b, bb - c * tB);
    }
    // forma fechada com tangentes diferentes: o + d·tT >= t e o − d·tB <= b
    const dY = (t - b) / (tT + tB);
    const dX = (r - l) / (2 * tx);
    fitDist = Math.max(dX, dY) * base.distScale;
    const d = fitDist / base.distScale;
    // centro vertical: encosta na restrição que manda
    // com folga sobrando, a cena sobe: encosta quase no limite de cima e deixa o rodapé livre para os chips
    const oY = dY >= dX ? t - dY * tT : lerp(t - d * tT, b + d * tB, 0.12);
    _fitTarget.copy(boxCentre).addScaledVector(_u, (r + l) / 2).addScaledVector(_v, oY);
  }

  function resolve(dt, time, motion) {
    // tween da pose
    let k = 1;
    if (tween < 1) {
      tween = tweenDur > 0 ? Math.min(1, tween + dt / tweenDur) : 1;
      k = easeInOutCubic(tween);
    }
    // órbita: arrasto direto, depois inércia com atrito
    if (pendingDelta !== 0) {
      // a velocidade só vale como "arremesso" depois de alguns quadros seguidos de arrasto (um orbitBy avulso,
      // por teclado ou por código, não deve sair deslizando)
      dragStreak++;
      const inst = Math.max(-MAX_THROW, Math.min(MAX_THROW, pendingDelta / Math.max(dt, 1 / 120)));
      orbitVel = dragStreak >= 3 ? lerp(orbitVel, inst, 0.5) : 0;
      pendingDelta = 0;
      sinceDrag = 0;
    } else {
      dragStreak = 0;
      sinceDrag += dt;
      if (sinceDrag > 0.05 && Math.abs(orbitVel) > 0.5) {
        orbitTarget = Math.min(ORBIT_LIMIT_DEG, Math.max(-ORBIT_LIMIT_DEG, orbitTarget + orbitVel * dt));
        orbitVel *= Math.exp(-dt / 0.3);
        if (Math.abs(orbitTarget) >= ORBIT_LIMIT_DEG) orbitVel = 0;
      } else if (sinceDrag > 0.05) {
        orbitVel = 0;
      }
    }
    orbitOffset = damp(orbitOffset, orbitTarget, 0.08, dt);
    if (Math.abs(orbitOffset - orbitTarget) < 0.01) orbitOffset = orbitTarget;

    // respiração lenta quando parado (só com movimento completo)
    let idleAz = 0;
    let idleEl = 0;
    if (motion === "full") {
      idleAz = 2.2 * Math.sin((time * Math.PI * 2) / 45);
      idleEl = 0.5 * Math.sin((time * Math.PI * 2) / 60 + 1.3);
    }

    // em retrato a vista padrão fica mais frontal: o lote é comprido e assim ocupa melhor a largura
    const aspect = width / Math.max(1, height);
    const narrow = 1 - clamp01((aspect - 0.8) / 0.6);
    const toAz = to.auto ? to.az * lerp(1, PORTRAIT_AZ, narrow) : to.az;
    baseAzNow = k >= 1 ? toAz : lerp(from.az, toAz, k);
    baseElNow = k >= 1 ? to.el : lerp(from.el, to.el, k);
    const az = baseAzNow + orbitOffset + idleAz;
    const el = Math.min(88, Math.max(1.5, baseElNow + idleEl));
    const fov = lerp(from.fov, to.fov != null ? to.fov : base.fov, k);
    computeFit(az, el, fov, narrow);
    const distTo = to.dist != null && to.dist > 0 ? to.dist : fitDist;
    const dist = lerp(from.dist > 0 ? from.dist : fitDist, distTo, k);
    cur.az = az;
    cur.el = el;
    cur.fov = fov;
    cur.dist = k >= 1 && !(to.dist > 0) ? fitDist : dist;
    if (to.hasTarget) _p.copy(toTarget);
    else _p.copy(_fitTarget);
    if (k < 1) cur.target.copy(from.target).lerp(_p, k);
    else cur.target.copy(_p);
    curValid = true;

    camera.fov = fov;
    camera.aspect = width / Math.max(1, height);
    camera.position.copy(cur.target).addScaledVector(_w, cur.dist);
    camera.up.set(0, 1, 0);
    camera.lookAt(cur.target);
    camera.near = Math.max(0.5, cur.dist * 0.08);
    camera.far = cur.dist * 4 + 400;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
    dirty = false;
  }

  function snapshotFrom() {
    if (!curValid) resolve(0, 0, "frozen");
    // "de onde": a pose efetiva agora, sem a órbita e sem a respiração
    from.az = baseAzNow;
    from.el = baseElNow;
    from.fov = cur.fov;
    from.dist = cur.dist;
    from.target.copy(cur.target);
  }

  const api = {
    camera,
    base,
    /** Referencial do lote (centro e eixos no mundo). */
    setFrame(lotCentre, lotFront, lotRight) {
      centre.copy(lotCentre);
      frontDir.copy(lotFront).setY(0).normalize();
      rightDir.copy(lotRight).setY(0).normalize();
      dirty = true;
    },
    /**
     * Caixa a enquadrar, no referencial do lote: x para a direita (visto da rua), z para a rua, y para cima.
     * @param {{minX:number,maxX:number,minY:number,maxY:number,minZ:number,maxZ:number}} box
     */
    setFitBox(box) {
      let n = 0;
      boxCentre.set(0, 0, 0);
      for (let ix = 0; ix < 2; ix++) {
        for (let iy = 0; iy < 2; iy++) {
          for (let iz = 0; iz < 2; iz++) {
            const x = ix ? box.maxX : box.minX;
            const y = iy ? box.maxY : box.minY;
            const z = iz ? box.maxZ : box.minZ;
            corners[n].copy(centre).addScaledVector(rightDir, x).addScaledVector(frontDir, z);
            corners[n].y += y;
            boxCentre.add(corners[n]);
            n++;
          }
        }
      }
      boxCentre.multiplyScalar(1 / 8);
      boxMinY = box.minY;
      hasBox = true;
      dirty = true;
    },
    /**
     * Folgas extras para os chips: { top, bottom, rock, portraitTop, portraitBottom, portraitRock } (frações do quadro;
     * rock/portraitRock = parte da rocha sob a ilha que precisa caber em retrato).
     */
    setBias(b) {
      if (!b) return;
      for (const k of Object.keys(bias)) {
        if (typeof b[k] === "number" && Number.isFinite(b[k])) bias[k] = Math.min(k === "portraitRock" || k === "rock" ? 1 : 0.4, Math.max(0, b[k]));
      }
      dirty = true;
    },
    /** Folga nas bordas, em fração do quadro (0..0.3). */
    setPadding(x, y) {
      padX = Math.min(0.3, Math.max(0, x));
      padY = Math.min(0.3, Math.max(0, y));
      dirty = true;
    },
    resize(w, h) {
      width = Math.max(1, w);
      height = Math.max(1, h);
      dirty = true;
    },
    /**
     * Define a pose base. `cam` null volta ao padrão da casa. Campos ausentes mantêm o padrão.
     * @param {{az?:number, el?:number, dist?:number, fov?:number, target?:THREE.Vector3}|null} cam
     * @param {number} tweenMs 0 = imediato
     */
    setPose(cam, tweenMs) {
      const c = cam || {};
      const ms = typeof tweenMs === "number" && tweenMs > 0 ? tweenMs : 0;
      if (ms > 0) snapshotFrom();
      to.auto = !(typeof c.az === "number" && Number.isFinite(c.az));
      // pose explícita (intro, conferência com foto): a órbita do usuário volta ao centro
      if (!to.auto) {
        orbitTarget = 0;
        orbitVel = 0;
        if (ms <= 0) orbitOffset = 0;
      }
      to.az = num(c.az, base.az);
      to.el = Math.min(88, Math.max(1.5, num(c.el, base.el)));
      to.dist = num(c.dist, 0) > 0 ? c.dist : null;
      to.fov = num(c.fov, 0) > 0 ? Math.min(60, Math.max(5, c.fov)) : null;
      to.hasTarget = !!(c.target && c.target.isVector3);
      if (to.hasTarget) toTarget.copy(c.target);
      if (ms > 0) {
        tween = 0;
        tweenDur = ms / 1000;
      } else {
        tween = 1;
        tweenDur = 0;
        from.az = to.az;
        from.el = to.el;
        from.fov = to.fov != null ? to.fov : base.fov;
        from.dist = to.dist || 0;
      }
      dirty = true;
    },
    /** Arrasto horizontal vindo do shell (graus), limitado a ±70° em torno da pose base. */
    orbitBy(deltaDeg) {
      if (!Number.isFinite(deltaDeg) || deltaDeg === 0) return;
      const next = Math.min(ORBIT_LIMIT_DEG, Math.max(-ORBIT_LIMIT_DEG, orbitTarget + deltaDeg));
      pendingDelta += next - orbitTarget;
      orbitTarget = next;
      sinceDrag = 0;
      dirty = true;
    },
    resetOrbit() {
      orbitTarget = 0;
      orbitVel = 0;
      dirty = true;
    },
    /** Avança tweens/inércia e posiciona a câmera. */
    update(dt, time, motion) {
      resolve(dt, time, motion);
    },
    /** Ainda há algo em movimento (tween, inércia, arrasto)? */
    isMoving() {
      return (
        dirty ||
        tween < 1 ||
        pendingDelta !== 0 ||
        Math.abs(orbitVel) > 0.5 ||
        Math.abs(orbitOffset - orbitTarget) > 0.01
      );
    },
    /** Pose efetiva do último quadro. */
    get current() {
      return cur;
    },
    /**
     * Projeta um ponto do mundo em pixels CSS do canvas.
     * @param {THREE.Vector3} world
     * @param {{x:number,y:number,visible:boolean}} out
     */
    project(world, out) {
      _p.copy(world).project(camera);
      out.x = (_p.x * 0.5 + 0.5) * width;
      out.y = (-_p.y * 0.5 + 0.5) * height;
      out.visible = _p.z > -1 && _p.z < 1 && Math.abs(_p.x) <= 1.02 && Math.abs(_p.y) <= 1.02;
      return out;
    },
    /** Fração 0..1 do tween de pose em curso (1 = parado). */
    get tweenProgress() {
      return clamp01(tween);
    },
  };
  return api;
}
