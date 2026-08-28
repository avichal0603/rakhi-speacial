window.RakhiApp = window.RakhiApp || {};

/**
 * Multi-depth parallax effects utilizing GSAP and ScrollTrigger.
 */
window.RakhiApp.Parallax = (() => {
  const { $$, isInViewport } = window.RakhiApp.DOMUtils;
  const { prefersReducedMotion, isMobile } = window.RakhiApp.Detect;
  
  let elements = [];

  const init = () => {
    if (prefersReducedMotion()) return;
    
    // Using GSAP ScrollTrigger for performance and synced scrolling
    const nodes = $$('[data-parallax]');
    
    nodes.forEach(node => {
      const speed = parseFloat(node.dataset.parallax) || 0.5;
      const type = node.dataset.parallaxType || 'y'; // y, x, scale, rotate
      
      // Calculate movement based on speed
      // Speed 1 = moves at scroll speed. Speed 0.5 = half scroll speed. Negative = opposite direction
      const yVal = type === 'y' ? window.innerHeight * speed : 0;
      const xVal = type === 'x' ? window.innerWidth * speed : 0;
      const scaleVal = type === 'scale' ? 1 + speed : 1;
      const rotateVal = type === 'rotate' ? speed * 360 : 0;

      // Adjust for mobile (reduce effect)
      const multiplier = isMobile() ? 0.5 : 1;

      gsap.to(node, {
        y: yVal * multiplier,
        x: xVal * multiplier,
        scale: scaleVal,
        rotation: rotateVal,
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          // invalidateOnRefresh: true
        }
      });
      
      elements.push(node);
    });

    // Special layered parallax for background meshes
    const meshes = $$('.layer-mesh');
    meshes.forEach((mesh, index) => {
      gsap.to(mesh, {
        y: (index + 1) * -50, // Deeper layers move slower
        ease: "none",
        scrollTrigger: {
          trigger: mesh.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });
  };

  const refresh = () => {
    ScrollTrigger.refresh();
  };

  return { init, refresh };
})();
