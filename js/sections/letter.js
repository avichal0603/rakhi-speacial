window.RakhiApp = window.RakhiApp || {};

/**
 * Letter Section Logic.
 * SVG drawing, text reveal, wax seal animation.
 */
window.RakhiApp.LetterSection = (() => {
  const { $, $$ } = window.RakhiApp.DOMUtils;
  const { prefersReducedMotion } = window.RakhiApp.Detect;

  const init = () => {
    const container = $('.letter__container');
    if (!container) return;

    // 1. Reveal Container
    gsap.to(container, {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 1.5,
      ease: "power3.out",
      scrollTrigger: {
        trigger: '.letter',
        start: "top 60%"
      }
    });

    // 2. Decor Corners reveal
    const corners = $$('.letter__corner');
    gsap.to(corners, {
      opacity: 1,
      stagger: 0.2,
      duration: 1,
      delay: 0.5,
      scrollTrigger: {
        trigger: '.letter',
        start: "top 60%"
      }
    });

    // 3. Text Reveal Line by Line
    const lines = $$('.letter__line, .letter__greeting, .letter__signature > *');
    
    gsap.to(lines, {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      stagger: 0.15,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '.letter__content',
        start: "top 75%"
      }
    });

    // 4. Wax Seal Stamp Effect
    const seal = $('.letter__seal');
    if (seal && !prefersReducedMotion()) {
      gsap.to(seal, {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.6,
        ease: "back.out(3)",
        scrollTrigger: {
          trigger: seal,
          start: "top 90%"
        },
        onComplete: () => {
          // Add a tiny particle burst on stamp
          if (window.RakhiApp.Confetti) {
            const rect = seal.getBoundingClientRect();
            window.RakhiApp.Confetti.fire(rect.left + rect.width/2, rect.top + rect.height/2, 20);
          }
        }
      });
    } else if (seal) {
      gsap.to(seal, { opacity: 1, scale: 1, rotation: 0, scrollTrigger: { trigger: seal }});
    }

    // 5. Setup Highlight interaction
    const highlights = $$('.highlight');
    highlights.forEach(h => {
      ScrollTrigger.create({
        trigger: h,
        start: "top 80%",
        onEnter: () => h.classList.add('active')
      });
    });
  };

  return { init };
})();
