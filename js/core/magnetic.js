window.RakhiApp = window.RakhiApp || {};

/**
 * Magnetic elements interaction system.
 */
window.RakhiApp.Magnetic = (() => {
  const { $$, getViewportPosition } = window.RakhiApp.DOMUtils;
  const { lerp } = window.RakhiApp.MathUtils;
  const { isTouchDevice } = window.RakhiApp.Detect;

  let elements = [];
  let isActive = false;
  let rafId;

  const mouse = { x: 0, y: 0 };

  class MagneticItem {
    constructor(el) {
      this.el = el;
      this.bounds = getViewportPosition(el);
      this.strength = parseFloat(el.dataset.magneticStrength) || 0.4;
      this.pullDistance = parseFloat(el.dataset.magneticDistance) || 100;
      this.state = {
        tx: 0, ty: 0,
        currentTx: 0, currentTy: 0
      };
      this.isHovering = false;
    }

    calculate() {
      // Calculate center of element
      const cx = this.bounds.left + this.bounds.width / 2;
      const cy = this.bounds.top + this.bounds.height / 2;
      
      // Distance from mouse to center
      const dx = mouse.x - cx;
      const dy = mouse.y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // If mouse is near, pull it
      if (dist < this.bounds.width/2 + this.pullDistance) {
        this.isHovering = true;
        this.state.tx = (dx * this.strength);
        this.state.ty = (dy * this.strength);
      } else {
        this.isHovering = false;
        this.state.tx = 0;
        this.state.ty = 0;
      }
    }

    render() {
      // Lerp for smooth magnetic pull and release
      this.state.currentTx = lerp(this.state.currentTx, this.state.tx, 0.1);
      this.state.currentTy = lerp(this.state.currentTy, this.state.ty, 0.1);
      
      // Optimization: Only update transform if needed
      if (Math.abs(this.state.currentTx) > 0.01 || Math.abs(this.state.currentTy) > 0.01) {
        this.el.style.transform = `translate(${this.state.currentTx}px, ${this.state.currentTy}px)`;
      } else {
        this.el.style.transform = '';
      }
    }

    resize() {
      // Reset transform before measuring bounds
      this.el.style.transform = '';
      this.bounds = getViewportPosition(this.el);
    }
  }

  const init = () => {
    if (isTouchDevice()) return;

    const nodes = $$('[data-magnetic]');
    elements = nodes.map(node => new MagneticItem(node));

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('resize', () => {
      elements.forEach(item => item.resize());
    });
    
    // Also update on scroll since viewport positions change
    window.addEventListener('scroll', () => {
      elements.forEach(item => item.resize());
    }, { passive: true });

    isActive = true;
    loop();
  };

  const loop = () => {
    if (!isActive) return;
    
    elements.forEach(item => {
      item.calculate();
      item.render();
    });
    
    rafId = requestAnimationFrame(loop);
  };

  const refresh = () => {
    elements.forEach(item => item.resize());
  };

  const destroy = () => {
    isActive = false;
    cancelAnimationFrame(rafId);
    elements.forEach(item => {
      item.el.style.transform = '';
    });
    elements = [];
  };

  return { init, refresh, destroy };
})();
