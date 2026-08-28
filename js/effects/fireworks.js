window.RakhiApp = window.RakhiApp || {};

/**
 * Epic fireworks display for the finale (Serene Theme).
 * Soft pastel explosions in pink, blue, lavender, and gold.
 */
window.RakhiApp.Fireworks = (() => {
  const { create } = window.RakhiApp.DOMUtils;
  const { randomRange } = window.RakhiApp.MathUtils;
  
  let canvas, ctx;
  let rockets = [];
  let explosions = [];
  let isActive = false;
  let rafId;

  const colors = ['#D4899B', '#B0C4DE', '#C8B8D8', '#FFFFFF', '#C4956A', '#F2D0D6', '#AECCE4'];

  class Rocket {
    constructor(w, h) {
      this.x = randomRange(w * 0.2, w * 0.8);
      this.y = h;
      this.targetY = randomRange(h * 0.1, h * 0.4);
      this.vx = randomRange(-2, 2);
      this.vy = randomRange(-15, -10);
      this.color = '#FFFFFF';
      this.trail = [];
    }
    update() {
      this.trail.push({x: this.x, y: this.y});
      if (this.trail.length > 5) this.trail.shift();
      
      this.x += this.vx;
      this.vy += 0.15;
      this.y += this.vy;

      ctx.beginPath();
      ctx.moveTo(this.trail[0].x, this.trail[0].y);
      for (let i = 1; i < this.trail.length; i++) {
        ctx.lineTo(this.trail[i].x, this.trail[i].y);
      }
      ctx.strokeStyle = `rgba(242, 208, 214, 0.5)`;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (this.vy >= -2 || this.y <= this.targetY) {
        explode(this.x, this.y);
        return false;
      }
      return true;
    }
  }

  class ExplosionParticle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      const angle = randomRange(0, Math.PI * 2);
      const speed = randomRange(2, 12);
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.friction = 0.95;
      this.gravity = 0.2;
      this.color = color;
      this.alpha = 1;
      this.decay = randomRange(0.015, 0.03);
    }
    update() {
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;

      ctx.beginPath();
      ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
      ctx.fill();

      return this.alpha > 0;
    }
  }

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
  };

  const explode = (x, y) => {
    const color = hexToRgb(colors[Math.floor(Math.random() * colors.length)]);
    const count = Math.floor(randomRange(80, 150));
    for (let i = 0; i < count; i++) {
      explosions.push(new ExplosionParticle(x, y, color));
    }
  };

  const init = (containerSelector) => {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    
    canvas = create('canvas');
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);
    ctx = canvas.getContext('2d', { alpha: true });

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);
  };

  const launch = () => {
    rockets.push(new Rocket(canvas.width, canvas.height));
  };

  const start = () => {
    if (isActive) return;
    isActive = true;
    loop();
  };

  const stop = () => {
    isActive = false;
    cancelAnimationFrame(rafId);
  };

  const loop = () => {
    if (!isActive) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'lighter';

    if (Math.random() < 0.05) {
      launch();
    }

    rockets = rockets.filter(r => r.update());
    explosions = explosions.filter(p => p.update());

    rafId = requestAnimationFrame(loop);
  };

  return { init, start, stop, launch };
})();
