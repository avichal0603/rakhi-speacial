window.RakhiApp = window.RakhiApp || {};

/**
 * Canvas Confetti Burst effect (Serene Theme).
 */
window.RakhiApp.Confetti = (() => {
  const { create } = window.RakhiApp.DOMUtils;
  const { randomRange } = window.RakhiApp.MathUtils;
  
  let canvas, ctx;
  let particles = [];
  let isActive = false;
  let rafId;

  const colors = ['#D4899B', '#B0C4DE', '#C8B8D8', '#C4956A', '#F2D0D6', '#AECCE4', '#FFFFFF'];

  class ConfettiParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.w = randomRange(5, 12);
      this.h = randomRange(10, 20);
      this.vx = randomRange(-8, 8);
      this.vy = randomRange(-15, -5);
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.tilt = randomRange(-10, 10);
      this.tiltAngle = 0;
      this.tiltAngleInc = (randomRange(0.07, 0.12) * (Math.random() > 0.5 ? 1 : -1));
      this.gravity = 0.5;
      this.friction = 0.98;
    }

    update() {
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.tiltAngle += this.tiltAngleInc;
      
      const tiltX = Math.sin(this.tiltAngle) * this.w;
      const tiltY = Math.cos(this.tiltAngle) * this.h;

      ctx.beginPath();
      ctx.fillStyle = this.color;
      ctx.moveTo(this.x + this.tilt + this.w, this.y);
      ctx.lineTo(this.x + this.tilt, this.y + tiltY);
      ctx.lineTo(this.x + this.tilt - tiltX, this.y + tiltY - this.h);
      ctx.lineTo(this.x + this.tilt - tiltX + this.w, this.y - this.h);
      ctx.closePath();
      ctx.fill();

      return this.y < canvas.height + 50;
    }
  }

  const ensureInit = () => {
    if (canvas) return;
    canvas = create('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9000';
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
  };

  const fire = (x = window.innerWidth / 2, y = window.innerHeight / 2, count = 100) => {
    ensureInit();
    
    for (let i = 0; i < count; i++) {
      particles.push(new ConfettiParticle(x, y));
    }

    if (!isActive) {
      isActive = true;
      loop();
    }
  };

  const loop = () => {
    if (!isActive) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles = particles.filter(p => p.update());
    
    if (particles.length > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      isActive = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return { fire };
})();
