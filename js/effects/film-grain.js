window.RakhiApp = window.RakhiApp || {};

/**
 * Procedural Film Grain Overlay.
 * Renders noise to an offscreen canvas and applies it as a pattern at ~24fps for a cinematic feel.
 */
window.RakhiApp.FilmGrain = (() => {
  const { create } = window.RakhiApp.DOMUtils;
  const { getPerformanceLevel, hasHighDPI } = window.RakhiApp.Detect;

  let canvas, ctx;
  let isActive = false;
  let rafId;
  let lastTime = 0;
  const fps = 24;
  const interval = 1000 / fps;

  const init = () => {
    if (getPerformanceLevel() === 'low') return;

    canvas = create('canvas', 'film-grain');
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d', { alpha: true });

    // Scale down resolution of grain for performance, especially on high DPI
    const scale = hasHighDPI() ? 0.5 : 1;
    
    const resize = () => {
      canvas.width = window.innerWidth * scale;
      canvas.height = window.innerHeight * scale;
    };
    
    resize();
    window.addEventListener('resize', resize);

    isActive = true;
    requestAnimationFrame(loop);
  };

  const drawNoise = () => {
    const w = canvas.width;
    const h = canvas.height;
    
    // Create ImageData (faster than drawing primitives)
    const idata = ctx.createImageData(w, h);
    const buffer32 = new Uint32Array(idata.data.buffer);
    const len = buffer32.length;

    // Fast random noise generation
    for (let i = 0; i < len; i++) {
      if (Math.random() < 0.5) {
        buffer32[i] = 0xff000000; // Black
      } else {
        buffer32[i] = 0x00000000; // Transparent
      }
    }

    ctx.putImageData(idata, 0, 0);
  };

  const loop = (time) => {
    if (!isActive) return;

    // Throttle to target FPS
    const deltaTime = time - lastTime;
    if (deltaTime > interval) {
      drawNoise();
      lastTime = time - (deltaTime % interval);
    }

    rafId = requestAnimationFrame(loop);
  };

  const destroy = () => {
    isActive = false;
    cancelAnimationFrame(rafId);
    if (canvas) canvas.remove();
  };

  return { init, destroy };
})();
