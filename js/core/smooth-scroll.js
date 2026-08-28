window.RakhiApp = window.RakhiApp || {};

/**
 * Smooth scroll setup via Lenis and GSAP syncing.
 */
window.RakhiApp.SmoothScroll = (() => {
  const { $, getScrollPercent } = window.RakhiApp.DOMUtils;
  const { prefersReducedMotion } = window.RakhiApp.Detect;
  let lenis;
  let progressBar;
  let isInitialized = false;

  const init = () => {
    if (isInitialized) return;
    
    if (prefersReducedMotion()) {
      // Basic fallback
      window.addEventListener('scroll', updateProgressBar);
      return;
    }

    // Initialize Lenis
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    progressBar = $('.scroll-progress-bar');

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    lenis.on('scroll', updateProgressBar);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    isInitialized = true;
  };

  const updateProgressBar = () => {
    if (!progressBar) return;
    const progress = getScrollPercent();
    progressBar.style.width = `${progress}%`;
  };

  const scrollTo = (target, options = {}) => {
    if (lenis) {
      lenis.scrollTo(target, options);
    } else {
      const el = typeof target === 'string' ? $(target) : target;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const stop = () => {
    if (lenis) lenis.stop();
  };

  const start = () => {
    if (lenis) lenis.start();
  };

  const destroy = () => {
    if (lenis) {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    }
    window.removeEventListener('scroll', updateProgressBar);
    isInitialized = false;
  };

  return { init, scrollTo, stop, start, destroy };
})();
