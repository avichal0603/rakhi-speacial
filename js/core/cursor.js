window.RakhiApp = window.RakhiApp || {};

/**
 * Spring-physics custom cursor system.
 */
window.RakhiApp.Cursor = (() => {
  const { $, create, addEventListenerMulti } = window.RakhiApp.DOMUtils;
  const { springPhysics, lerp, distance } = window.RakhiApp.MathUtils;
  const { isTouchDevice, prefersReducedMotion } = window.RakhiApp.Detect;

  let container, dot, ring;
  let trailDots = [];
  
  const state = {
    mouse: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
    dot: { x: window.innerWidth / 2, y: window.innerHeight / 2, vx: 0, vy: 0 },
    ring: { x: window.innerWidth / 2, y: window.innerHeight / 2, vx: 0, vy: 0 },
    trail: [], // array of positions
    currentState: 'default',
    isVisible: false,
    isActive: false,
    history: []
  };

  const config = {
    trailCount: 6,
    ringStiffness: 0.12,
    ringDamping: 0.65,
    trailStiffness: 0.2,
    trailDamping: 0.8,
  };

  let rafId;

  const init = () => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    
    container = $('#cursor-container');
    if (!container) return;

    // Create dot
    dot = create('div', 'cursor-dot');
    container.appendChild(dot);

    // Create ring
    ring = create('div', 'cursor-ring');
    container.appendChild(ring);

    // Create trail dots
    for (let i = 0; i < config.trailCount; i++) {
      const trailDot = create('div', 'cursor-trail-dot');
      const size = 6 - (i * 0.8);
      trailDot.style.width = `${size}px`;
      trailDot.style.height = `${size}px`;
      trailDot.style.opacity = 0.5 - (i * 0.08);
      container.appendChild(trailDot);
      trailDots.push(trailDot);
      state.trail.push({ x: state.mouse.x, y: state.mouse.y, vx: 0, vy: 0 });
    }

    bindEvents();
    state.isActive = true;
    gsap.ticker.add(render);
  };

  const bindEvents = () => {
    window.addEventListener('mousemove', (e) => {
      state.mouse.x = e.clientX;
      state.mouse.y = e.clientY;
      
      // Track history for velocity
      state.history.push({ x: e.clientX, y: e.clientY, time: performance.now() });
      if (state.history.length > 5) state.history.shift();
      
      if (!state.isVisible) {
        state.isVisible = true;
        dot.style.opacity = 1;
        ring.style.opacity = 1;
      }
    });

    window.addEventListener('mouseleave', () => {
      state.isVisible = false;
      dot.style.opacity = 0;
      ring.style.opacity = 0;
    });

    window.addEventListener('mousedown', () => setState('click'));
    window.addEventListener('mouseup', () => setState('default'));

    // Global interactive elements handling
    document.body.addEventListener('mouseover', (e) => {
      const target = e.target.closest('a, button, input, [data-cursor], [data-magnetic]');
      if (target) {
        if (target.dataset.cursor === 'drag') {
          setState('drag');
        } else {
          setState('hover');
        }
      }
    });

    document.body.addEventListener('mouseout', (e) => {
      const target = e.target.closest('a, button, input, [data-cursor], [data-magnetic]');
      if (target) {
        setState('default');
      }
    });
  };

  const setState = (newState) => {
    if (state.currentState === newState) return;
    
    ring.classList.remove(state.currentState);
    state.currentState = newState;
    if (newState !== 'default') {
      ring.classList.add(newState);
    }
  };

  const render = () => {
    if (!state.isActive) return;

    // Dot rigidly follows mouse (slight lerp for smoothness)
    state.dot.x = lerp(state.dot.x, state.mouse.x, 0.4);
    state.dot.y = lerp(state.dot.y, state.mouse.y, 0.4);
    dot.style.transform = `translate(${state.dot.x}px, ${state.dot.y}px)`;

    // Ring spring physics
    const ringX = springPhysics(state.ring.x, state.mouse.x, state.ring.vx, config.ringStiffness, config.ringDamping);
    const ringY = springPhysics(state.ring.y, state.mouse.y, state.ring.vy, config.ringStiffness, config.ringDamping);
    
    state.ring.x = ringX.position;
    state.ring.vx = ringX.velocity;
    state.ring.y = ringY.position;
    state.ring.vy = ringY.velocity;

    // Velocity scale/rotation effect on ring
    const velX = state.mouse.x - state.ring.x;
    const velY = state.mouse.y - state.ring.y;
    const velMag = Math.sqrt(velX * velX + velY * velY);
    const stretch = Math.min(1 + velMag * 0.005, 1.5);
    const angle = Math.atan2(velY, velX) * 180 / Math.PI;

    if (state.currentState !== 'hover' && state.currentState !== 'click') {
      ring.style.transform = `translate(${state.ring.x}px, ${state.ring.y}px) rotate(${angle}deg) scaleX(${stretch})`;
    } else {
      ring.style.transform = `translate(${state.ring.x}px, ${state.ring.y}px)`;
    }

    // Pass global cursor vars to CSS (for glow effects)
    document.documentElement.style.setProperty('--r-cursor-x', `${state.mouse.x}px`);
    document.documentElement.style.setProperty('--r-cursor-y', `${state.mouse.y}px`);

    // Trail physics
    let prevPoint = { x: state.dot.x, y: state.dot.y };
    for (let i = 0; i < config.trailCount; i++) {
      const p = state.trail[i];
      const tx = springPhysics(p.x, prevPoint.x, p.vx, config.trailStiffness - (i*0.01), config.trailDamping);
      const ty = springPhysics(p.y, prevPoint.y, p.vy, config.trailStiffness - (i*0.01), config.trailDamping);
      
      p.x = tx.position;
      p.vx = tx.velocity;
      p.y = ty.position;
      p.vy = ty.velocity;
      
      trailDots[i].style.transform = `translate(${p.x}px, ${p.y}px)`;
      prevPoint = { x: p.x, y: p.y };
    }
  };

  const destroy = () => {
    state.isActive = false;
    gsap.ticker.remove(render);
    if (container) container.innerHTML = '';
  };

  return { init, setState, destroy };
})();
