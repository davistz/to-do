// Laço de render do herói.
//   - requestAnimationFrame só existe enquanto a cena está ativa (visível) e com contexto WebGL válido;
//   - contínuo (movimento completo, tiers mid/high): 60 fps nos primeiros 10 s, durante interação e tweens;
//     depois cai para a taxa ambiente (30 fps);
//   - sob demanda (tier low, movimento reduzido/congelado): só desenha quando alguém pede ou há tween em curso;
//   - dt limitado a 0,1 s; uTime dá a volta em 3600 s (congelado: fica no valor pedido);
//   - governador: se os quadros ficam caros por tempo suficiente, avisa o dono (DPR menor -> bloom off -> tier);
//   - webglcontextlost / webglcontextrestored: para e retoma sem quebrar.
// Nada aqui aloca por quadro.

const TIME_WRAP = 3600;
const MAX_DT = 0.1;
/** Custo de quadro (ms) acima do qual o governador conta um quadro ruim. 40 ms tolera o modo de economia (30 fps). */
const SLOW_FRAME_MS = 40;

/**
 * @param {object} opts
 * @param {(dt:number, time:number) => boolean} opts.frame  desenha um quadro; devolve true se ainda há animação em curso
 * @param {HTMLCanvasElement} opts.canvas
 * @param {object} opts.tierCfg { fps, ambientFps, idleAfterS, onDemand }
 * @param {'full'|'reduced'|'frozen'} opts.motion
 * @param {number} [opts.time] uTime inicial (s)
 * @param {() => void} [opts.onSlow] governador: os quadros estão caros
 * @param {() => void} [opts.onContextLost]
 * @param {() => void} [opts.onContextRestored]
 */
export function createLoop(opts) {
  const { frame, canvas } = opts;
  const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame : null;
  const caf = typeof cancelAnimationFrame === "function" ? cancelAnimationFrame : null;

  let motion = opts.motion || "full";
  let tierCfg = opts.tierCfg || {};
  let active = false;
  let contextLost = false;
  let disposed = false;
  let handle = 0;
  let last = -1;
  let acc = 0;
  let time = Number.isFinite(opts.time) ? ((opts.time % TIME_WRAP) + TIME_WRAP) % TIME_WRAP : 0;
  let dirty = true;
  let animating = false;
  let boost = 0; // segundos restantes em taxa cheia
  let frames = 0;
  // governador
  let renderStamp = -1;
  let slowScore = 0;
  let cooldown = 3;
  let fpsCap = 0; // 0 = sem teto extra

  const continuous = () => motion === "full" && !tierCfg.onDemand;
  const fullFps = () => {
    const f = tierCfg.fps || 60;
    return fpsCap > 0 ? Math.min(f, fpsCap) : f;
  };
  const ambientFps = () => {
    const f = tierCfg.ambientFps || 30;
    return fpsCap > 0 ? Math.min(f, fpsCap) : f;
  };

  function schedule() {
    if (handle || !raf || !active || contextLost || disposed) return;
    handle = raf(tick);
  }

  function draw(dt) {
    if (motion === "full") {
      time += dt;
      if (time >= TIME_WRAP) time -= TIME_WRAP;
    }
    dirty = false;
    animating = frame(dt, time) === true;
    frames++;
  }

  function tick(now) {
    handle = 0;
    if (!active || contextLost || disposed) return;
    let dtReal = last < 0 ? 0 : (now - last) / 1000;
    last = now;
    const long = dtReal > 0.25;
    if (dtReal > MAX_DT) dtReal = MAX_DT;
    if (dtReal < 0) dtReal = 0;

    // governador: custo = tempo entre o quadro desenhado e o rAF seguinte
    if (renderStamp >= 0 && !long) {
      const cost = now - renderStamp;
      if (cooldown > 0) cooldown -= dtReal;
      else if (continuous()) {
        slowScore = Math.max(0, slowScore + (cost > SLOW_FRAME_MS ? 1 : -0.5));
        if (slowScore > 45) {
          slowScore = 0;
          cooldown = 2.5;
          if (opts.onSlow) opts.onSlow();
        }
      }
    }
    renderStamp = -1;

    if (continuous()) {
      if (boost > 0) boost -= dtReal;
      const fps = boost > 0 || animating ? fullFps() : ambientFps();
      acc += dtReal;
      // 2 ms de folga para não perder quadros por jitter do rAF
      if (dirty || acc + 0.002 >= 1 / fps) {
        const dt = Math.min(MAX_DT, acc);
        acc = 0;
        draw(dt);
        renderStamp = now;
      }
      schedule();
    } else {
      if (dirty || animating) {
        draw(dtReal);
        renderStamp = now;
      }
      if (dirty || animating) schedule();
      else last = -1;
    }
  }

  function onLost(e) {
    e.preventDefault();
    contextLost = true;
    if (handle && caf) caf(handle);
    handle = 0;
    if (opts.onContextLost) opts.onContextLost();
  }
  function onRestored() {
    contextLost = false;
    last = -1;
    dirty = true;
    cooldown = 3;
    if (opts.onContextRestored) opts.onContextRestored();
    schedule();
  }
  if (canvas && canvas.addEventListener) {
    canvas.addEventListener("webglcontextlost", onLost, false);
    canvas.addEventListener("webglcontextrestored", onRestored, false);
  }

  return {
    /** O shell informa a visibilidade (IntersectionObserver + document.visibilityState). */
    setActive(on) {
      on = !!on;
      if (on === active) return;
      active = on;
      if (active) {
        last = -1;
        acc = 0;
        dirty = true;
        boost = Math.max(boost, tierCfg.idleAfterS || 0);
        cooldown = Math.max(cooldown, 2);
        slowScore = 0;
        schedule();
      } else if (handle && caf) {
        caf(handle);
        handle = 0;
      }
    },
    get active() {
      return active;
    },
    get contextLost() {
      return contextLost;
    },
    /** Pede um quadro (estado novo, resize, tema...). */
    invalidate() {
      dirty = true;
      schedule();
    },
    /** Mantém a taxa cheia por `seconds` (interação, tween de câmera, replay). */
    boost(seconds) {
      if (seconds > boost) boost = seconds;
      schedule();
    },
    /** Desenha já, fora do rAF (capturas, primeiro quadro). Não avança o relógio. */
    renderNow() {
      if (contextLost || disposed) return;
      dirty = false;
      animating = frame(0, time) === true;
      frames++;
      if (animating) schedule();
    },
    setMotion(next) {
      motion = next;
      last = -1;
      dirty = true;
      schedule();
    },
    setTierCfg(cfg) {
      tierCfg = cfg;
      dirty = true;
      schedule();
    },
    /** Teto extra de fps imposto pelo governador (0 = nenhum). */
    setFpsCap(fps) {
      fpsCap = fps > 0 ? fps : 0;
    },
    /** uTime manual (hero_freeze + hero_t). */
    setTime(seconds) {
      if (!Number.isFinite(seconds)) return;
      time = ((seconds % TIME_WRAP) + TIME_WRAP) % TIME_WRAP;
      dirty = true;
      schedule();
    },
    get time() {
      return time;
    },
    get frames() {
      return frames;
    },
    dispose() {
      disposed = true;
      active = false;
      if (handle && caf) caf(handle);
      handle = 0;
      if (canvas && canvas.removeEventListener) {
        canvas.removeEventListener("webglcontextlost", onLost, false);
        canvas.removeEventListener("webglcontextrestored", onRestored, false);
      }
    },
  };
}
