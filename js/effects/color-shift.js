window.RakhiApp = window.RakhiApp || {};

/**
 * Background color shifting based on scroll position using GSAP (Serene Theme).
 */
window.RakhiApp.ColorShift = (() => {
  const { $$ } = window.RakhiApp.DOMUtils;
  
  const init = () => {
    const sections = $$('[data-bg-color]');
    if (!sections.length) return;

    sections.forEach((section) => {
      const color = section.dataset.bgColor;
      
      ScrollTrigger.create({
        trigger: section,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: () => changeBg(color),
        onEnterBack: () => changeBg(color),
      });
    });
  };

  const changeBg = (color) => {
    gsap.to(document.documentElement, {
      "--r-dynamic-bg": color,
      duration: 1,
      ease: "power2.out"
    });
    gsap.to('body', {
      backgroundColor: color,
      duration: 1.5,
      ease: "power1.inOut"
    });
  };

  return { init };
})();
