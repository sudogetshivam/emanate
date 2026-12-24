import { useEffect, useRef } from 'react';
import { useWinterMode } from '../context/WinterContext';

const COL_WIDTH = 4;

function getMaxDriftHeight(width) {
  return width < 768 ? 42 : 56;
}

function getFlakeCount(width) {
  return width < 768 ? 32 : 60;
}

function getReducedStaticHeight(width) {
  return width < 768 ? 24 : 32;
}

function createFlake(width, height, randomY = false) {
  const radius = 1.0 + Math.random() * 2.2;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -8 - Math.random() * 40,
    radius,
    speedY: 18 + radius * 10 + Math.random() * 10, // calm px/sec
    swayAmp: 8 + Math.random() * 14,
    swayFreq: 0.4 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.28 + Math.random() * 0.54,
    alpha: 1,
  };
}

function buildStaticDrift(numCols, targetMax) {
  const arr = new Float32Array(numCols);
  const p1 = Math.random() * Math.PI * 2;
  const p2 = Math.random() * Math.PI * 2;
  for (let i = 0; i < numCols; i++) {
    const t = i / Math.max(1, numCols - 1);
    const wave =
      0.58 +
      0.22 * Math.sin(t * Math.PI * 3.1 + p1) +
      0.12 * Math.sin(t * Math.PI * 7.4 + p2) +
      0.08 * Math.cos(t * Math.PI * 1.4);
    arr[i] = Math.max(targetMax * 0.28, Math.min(targetMax, targetMax * wave));
  }
  return arr;
}

function resampleColumns(oldCols, newCount, maxHeight) {
  const next = new Float32Array(newCount);
  if (!oldCols || oldCols.length === 0) return next;
  const oldLen = oldCols.length;
  for (let i = 0; i < newCount; i++) {
    const pos = (i / Math.max(1, newCount - 1)) * (oldLen - 1);
    const left = Math.floor(pos);
    const right = Math.min(oldLen - 1, left + 1);
    const frac = pos - left;
    const value = oldCols[left] * (1 - frac) + oldCols[right] * frac;
    next[i] = Math.min(value, maxHeight);
  }
  return next;
}

function smoothColumns(cols, maxHeight) {
  const len = cols.length;
  if (len < 3) return;
  for (let i = 1; i < len - 1; i++) {
    const diffLeft = cols[i] - cols[i - 1];
    const diffRight = cols[i] - cols[i + 1];
    const maxSlope = 1.4;
    if (diffLeft > maxSlope) {
      const transfer = (diffLeft - maxSlope) * 0.3;
      cols[i] -= transfer;
      cols[i - 1] += transfer;
    }
    if (diffRight > maxSlope) {
      const transfer = (diffRight - maxSlope) * 0.3;
      cols[i] -= transfer;
      cols[i + 1] += transfer;
    }
    if (cols[i] > maxHeight) cols[i] = maxHeight;
  }
}

function drawDrift(ctx, cols, width, height, maxDrift) {
  const len = cols.length;
  if (len < 2) return;

  let peak = 0;
  for (let i = 0; i < len; i++) {
    if (cols[i] > peak) peak = cols[i];
  }
  if (peak < 0.3) return;

  const gradTop = height - Math.max(peak, maxDrift * 0.25);
  const grad = ctx.createLinearGradient(0, gradTop, 0, height);
  grad.addColorStop(0, 'rgba(238, 243, 248, 0.90)'); // #EEF3F8 crest
  grad.addColorStop(1, 'rgba(193, 210, 227, 0.80)'); // #C1D2E3 base

  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - cols[0]);

  for (let i = 0; i < len - 1; i++) {
    const x1 = i * COL_WIDTH;
    const y1 = height - cols[i];
    const x2 = (i + 1) * COL_WIDTH;
    const y2 = height - cols[i + 1];
    const midX = (x1 + x2) * 0.5;
    const midY = (y1 + y2) * 0.5;
    ctx.quadraticCurveTo(x1, y1, midX, midY);
  }

  ctx.lineTo(width, height - cols[len - 1]);
  ctx.lineTo(width, height);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();
}

export default function WinterSnow() {
  const { winterMode } = useWinterMode();
  const flakesCanvasRef = useRef(null);
  const driftCanvasRef = useRef(null);
  const winterRef = useRef(winterMode);
  const stateRef = useRef({
    width: 0,
    height: 0,
    dpr: 1,
    cols: new Float32Array(0),
    flakes: [],
    rafId: null,
    lastTime: 0,
    elapsed: 0,
    paused: false,
    reducedMotion: false,
  });

  useEffect(() => {
    winterRef.current = winterMode;
  }, [winterMode]);

  useEffect(() => {
    const flakesCanvas = flakesCanvasRef.current;
    const driftCanvas = driftCanvasRef.current;
    if (!flakesCanvas || !driftCanvas) return;
    const fCtx = flakesCanvas.getContext('2d');
    const dCtx = driftCanvas.getContext('2d');
    if (!fCtx || !dCtx) return;

    const state = stateRef.current;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    state.reducedMotion = mediaQuery.matches;

    const syncCanvasSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const maxHeight = getMaxDriftHeight(width);
      const numCols = Math.max(2, Math.ceil(width / COL_WIDTH) + 1);

      state.width = width;
      state.height = height;
      state.dpr = dpr;

      [flakesCanvas, driftCanvas].forEach((c) => {
        c.width = Math.floor(width * dpr);
        c.height = Math.floor(height * dpr);
        c.style.width = `${width}px`;
        c.style.height = `${height}px`;
      });
      fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (state.reducedMotion) {
        state.cols = winterRef.current
          ? buildStaticDrift(numCols, getReducedStaticHeight(width))
          : new Float32Array(numCols);
        fCtx.clearRect(0, 0, width, height);
        dCtx.clearRect(0, 0, width, height);
        if (winterRef.current) {
          drawDrift(dCtx, state.cols, width, height, getReducedStaticHeight(width));
        }
      } else {
        state.cols = resampleColumns(state.cols, numCols, maxHeight);
        const targetFlakes = getFlakeCount(width);
        if (winterRef.current && state.flakes.length > targetFlakes) {
          state.flakes.length = targetFlakes;
        }
      }
    };

    const depositSnow = (x, amount, maxHeight) => {
      const cols = state.cols;
      const len = cols.length;
      if (len === 0) return;

      const idx = Math.max(0, Math.min(len - 1, Math.round(x / COL_WIDTH)));
      const spread = 6; // gentle mound width

      for (let offset = -spread; offset <= spread; offset++) {
        const i = idx + offset;
        if (i < 0 || i >= len) continue;
        const dist = Math.abs(offset) / spread;
        const weight = Math.cos(dist * Math.PI * 0.5);
        // Subtle natural variation so the drift stays softly uneven
        const localCap =
          maxHeight * (0.86 + 0.14 * Math.sin(i * 0.11 + 1.2));
        if (cols[i] < localCap) {
          cols[i] = Math.min(localCap, cols[i] + amount * weight);
        }
      }
    };

    const tick = (now) => {
      if (state.paused) {
        state.rafId = null;
        return;
      }

      if (!state.lastTime) state.lastTime = now;
      const dt = Math.min((now - state.lastTime) / 1000, 0.05);
      state.lastTime = now;
      state.elapsed += dt;

      const { width, height, cols, flakes } = state;
      const maxHeight = getMaxDriftHeight(width);
      const isWinter = winterRef.current;

      fCtx.clearRect(0, 0, width, height);
      dCtx.clearRect(0, 0, width, height);

      // Update average drift fill for timing (~visible in 10s, full in ~60s)
      let avgHeight = 0;
      for (let i = 0; i < cols.length; i++) avgHeight += cols[i];
      avgHeight /= Math.max(1, cols.length);

      // Update & draw falling flakes (z-20: behind cards)
      const targetFlakes = getFlakeCount(width);
      if (isWinter && flakes.length < targetFlakes && Math.random() < 0.35) {
        flakes.push(createFlake(width, height, false));
      }

      for (let i = flakes.length - 1; i >= 0; i--) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        const swayX =
          f.x + Math.sin(state.elapsed * f.swayFreq + f.phase) * f.swayAmp;

        if (!isWinter) {
          f.alpha -= dt * 1.4;
          if (f.alpha <= 0) {
            flakes.splice(i, 1);
            continue;
          }
        }

        const colIdx = Math.max(
          0,
          Math.min(cols.length - 1, Math.round(swayX / COL_WIDTH))
        );
        const groundY = height - (cols[colIdx] || 0);

        if (f.y + f.radius >= groundY) {
          if (isWinter && avgHeight < maxHeight * 0.96) {
            const depositBase = width < 768 ? 1.55 : 1.75;
            depositSnow(swayX, depositBase * (0.65 + f.radius * 0.22), maxHeight);
          }

          if (isWinter) {
            flakes[i] = createFlake(width, height, false);
          } else {
            flakes.splice(i, 1);
          }
          continue;
        }

        fCtx.beginPath();
        fCtx.arc(swayX, f.y, f.radius, 0, Math.PI * 2);
        fCtx.fillStyle = `rgba(238, 243, 248, ${(f.opacity * f.alpha).toFixed(3)})`;
        fCtx.fill();
      }

      // Smooth snowdrift or gently melt when Winter Mode is turned off
      let maxCurrent = 0;
      if (isWinter) {
        smoothColumns(cols, maxHeight);
        for (let i = 0; i < cols.length; i++) {
          if (cols[i] > maxCurrent) maxCurrent = cols[i];
        }
      } else {
        const meltRate = 1.9 * dt;
        for (let i = 0; i < cols.length; i++) {
          cols[i] = Math.max(0, cols[i] - cols[i] * meltRate - dt * 6);
          if (cols[i] > maxCurrent) maxCurrent = cols[i];
        }
      }

      // Draw collected drift on top canvas (z-[35]: stays visible over scrolling cards)
      drawDrift(dCtx, cols, width, height, maxHeight);

      if (isWinter || flakes.length > 0 || maxCurrent > 0.25) {
        state.rafId = window.requestAnimationFrame(tick);
      } else {
        fCtx.clearRect(0, 0, width, height);
        dCtx.clearRect(0, 0, width, height);
        state.rafId = null;
        state.lastTime = 0;
      }
    };

    const startLoop = () => {
      if (state.reducedMotion) {
        syncCanvasSize();
        return;
      }
      if (!state.rafId && !state.paused) {
        state.lastTime = 0;
        state.rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        state.paused = true;
        if (state.rafId) {
          window.cancelAnimationFrame(state.rafId);
          state.rafId = null;
        }
      } else {
        state.paused = false;
        state.lastTime = 0;
        if (!state.reducedMotion && (winterRef.current || state.flakes.length > 0)) {
          startLoop();
        }
      }
    };

    const handleMotionChange = (event) => {
      state.reducedMotion = event.matches;
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.flakes = [];
      syncCanvasSize();
      if (!state.reducedMotion && winterRef.current) {
        startLoop();
      }
    };

    syncCanvasSize();

    if (winterRef.current && !state.reducedMotion) {
      const count = getFlakeCount(state.width);
      state.flakes = Array.from({ length: count }, () =>
        createFlake(state.width, state.height, true)
      );
      startLoop();
    }

    window.addEventListener('resize', syncCanvasSize);
    document.addEventListener('visibilitychange', handleVisibility);
    mediaQuery.addEventListener('change', handleMotionChange);

    flakesCanvas._startWinterLoop = startLoop;

    return () => {
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      window.removeEventListener('resize', syncCanvasSize);
      document.removeEventListener('visibilitychange', handleVisibility);
      mediaQuery.removeEventListener('change', handleMotionChange);
      delete flakesCanvas._startWinterLoop;
    };
  }, []);

  // React to Winter Mode toggles without resetting existing drift or flakes
  useEffect(() => {
    const flakesCanvas = flakesCanvasRef.current;
    if (flakesCanvas?._startWinterLoop) {
      flakesCanvas._startWinterLoop();
    }
  }, [winterMode]);

  return (
    <>
      {/* Falling snow flakes — behind cards (z-20) */}
      <canvas
        ref={flakesCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      />
      {/* Collected bottom snow drift — above scrolling cards (z-[35]), below nav/menus */}
      <canvas
        ref={driftCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[35] h-full w-full"
      />
    </>
  );
}
