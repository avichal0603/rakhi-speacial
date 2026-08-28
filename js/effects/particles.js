window.RakhiApp = window.RakhiApp || {};

/**
 * Ambient floating particles in the background (Serene Theme).
 * Soft blush, periwinkle, and lavender colored particles.
 */
window.RakhiApp.AmbientParticles = (() => {
  const { $, create } = window.RakhiApp.DOMUtils;
  const { randomRange, randomInt } = window.RakhiApp.MathUtils;
  const { getPerformanceLevel } = window.RakhiApp.Detect;

  let canvas, ctx;
  let particles = [];
  let isActive = false;
  let rafId;

  const config = {
    colors: [
      'rgba(212, 137, 155, 0.3)',   // Blush/pink
      'rgba(176, 196, 222, 0.25)',  // Periwinkle
      'rgba(200, 184, 216, 0.2)',   // Lavender
      'rgba(196, 149, 106, 0.15)',  // Warm gold
      'rgba(242, 208, 214, 0.25)',  // Light blush
      'rgba(174, 204, 228, 0.2)',   // Sky blue
    ],
    baseSpeed: 0.15,
    count: { high: 120, medium: 70, low: 25 }
  };

  class Particle {
    constructor(w, h) {
      this.reset(w, h);
    }

    reset(w, h) {
      this.x = randomRange(0, w);
      this.y = randomRange(0, h);
      this.size = randomRange(0.5, 3);
      this.speedX = randomRange(-config.baseSpeed, config.baseSpeed);
      this.speedY = randomRange(-config.baseSpeed * 1.5, -config.baseSpeed * 0.3);
      this.color = config.colors[randomInt(0, config.colors.length - 1)];
      this.opacity = randomRange(0.1, 0.6);
      this.pulseSpeed = randomRange(0.01, 0.04);
      this.pulseOffset = randomRange(0, Math.PI * 2);
    }

    update(w, h, time) {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around
      if (this.x < 0) this.x = w;
      if (this.x > w) this.x = 0;
      if (this.y < 0) this.y = h;

      const currentOpacity = this.opacity * (0.5 + 0.5 * Math.sin(time * this.pulseSpeed + this.pulseOffset));

      ctx.fillStyle = this.color;
      ctx.globalAlpha = currentOpacity;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const init = () => {
    canvas = create('canvas', 'ambient-particles');
    document.body.prepend(canvas);
    ctx = canvas.getContext('2d', { alpha: true });

    resize();
    window.addEventListener('resize', resize);

    const perf = getPerformanceLevel();
    const count = config.count[perf] || config.count.medium;

    for (let i = 0; i < count; i++) {
      particles.push(new Particle(canvas.width, canvas.height));
    }

    isActive = true;
    loop();
  };

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  const loop = (time) => {
    if (!isActive) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const t = Date.now() * 0.05;
    
    for (let i = 0; i < particles.length; i++) {
      particles[i].update(canvas.width, canvas.height, t);
    }
    
    ctx.globalAlpha = 1.0;
    rafId = requestAnimationFrame(loop);
  };

  const destroy = () => {
    isActive = false;
    cancelAnimationFrame(rafId);
    if (canvas) canvas.remove();
  };

  return { init, destroy };
})();
