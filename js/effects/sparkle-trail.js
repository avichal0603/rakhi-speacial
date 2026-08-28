window.RakhiApp = window.RakhiApp || {};

/**
 * Magic sparkle trails left by mouse movement (Serene Theme).
 */
window.RakhiApp.SparkleTrail = (() => {
  const { create } = window.RakhiApp.DOMUtils;
  const { randomRange } = window.RakhiApp.MathUtils;
  const { prefersReducedMotion } = window.RakhiApp.Detect;

  let container;
  const sparkleColors = ['#D4899B', '#B0C4DE', '#C8B8D8', '#C4956A', '#F2D0D6'];
  
  const createSparkle = (x, y) => {
    if (prefersReducedMotion()) return;
    
    const sparkle = create('div', 'sparkle');
    const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
    
    const size = randomRange(4, 12);
    const angle = randomRange(0, 360);
    const distance = randomRange(10, 40);
    const tx = Math.cos(angle * Math.PI / 180) * distance;
    const ty = Math.sin(angle * Math.PI / 180) * distance;
    
    Object.assign(sparkle.style, {
      position: 'absolute',
      left: `${x}px`,
      top: `${y}px`,
      width: `${size}px`,
      height: `${size}px`,
      background: color,
      borderRadius: '50%',
      pointerEvents: 'none',
      boxShadow: `0 0 10px ${color}`,
      zIndex: 9990,
      opacity: 1,
      transform: 'translate(-50%, -50%) scale(1)'
    });

    container.appendChild(sparkle);

    gsap.to(sparkle, {
      x: `+=${tx}`,
      y: `+=${ty}`,
      scale: 0,
      opacity: 0,
      duration: randomRange(0.6, 1.2),
      ease: "power2.out",
      onComplete: () => sparkle.remove()
    });
  };

  const init = () => {
    container = create('div', 'sparkle-container');
    container.style.position = 'fixed';
    container.style.inset = '0';
    container.style.pointerEvents = 'none';
    container.style.zIndex = '9990';
    document.body.appendChild(container);

    window.addEventListener('mousemove', (e) => {
      const target = e.target.closest('[data-magnetic]');
      if (target && Math.random() > 0.6) {
        createSparkle(e.clientX, e.clientY);
      }
    });
  };

  const emit = (x, y, count = 5) => {
    for (let i = 0; i < count; i++) {
      createSparkle(x, y);
    }
  };

  return { init, emit };
})();
