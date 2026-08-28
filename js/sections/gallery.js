window.RakhiApp = window.RakhiApp || {};

/**
 * Gallery Section Logic.
 * Horizontal scroll pinning using GSAP ScrollTrigger (Serene Theme).
 */
window.RakhiApp.GallerySection = (() => {
  const { $, $$ } = window.RakhiApp.DOMUtils;

  const init = () => {
    const gallerySection = $('.gallery');
    const wrapper = $('.gallery__wrapper');
    const track = $('.gallery__track');
    const cards = $$('.photo-card');
    if (!wrapper || !track || !cards.length) return;

    // Title reveal
    gsap.from('.gallery__header > *', {
      y: 30,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      scrollTrigger: {
        trigger: '.gallery',
        start: "top 70%"
      }
    });

    let mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      // Horizontal Scroll Tween for Desktop
      // Calculate how far to move track left based on its width vs window width
      const trackWidth = track.scrollWidth;
      const windowWidth = window.innerWidth;
      
      // If the track is wider than the screen, set up the pin
      if (trackWidth > windowWidth) {
        const xTranslate = trackWidth - windowWidth + 100; // adding 100px buffer for padding

        gsap.to(track, {
          x: -xTranslate,
          ease: "none",
          scrollTrigger: {
            trigger: gallerySection,
            pin: true,
            scrub: 1,
            start: "center center", // Pin when section is vertically centered
            end: () => "+=" + xTranslate, // Scroll distance equals translation amount
          }
        });
      }
    });

    // Cards reveal stagger
    gsap.to(cards, {
      y: 0,
      scale: 1,
      opacity: 1,
      stagger: 0.1,
      duration: 0.8,
      ease: "back.out(1.2)",
      scrollTrigger: {
        trigger: gallerySection,
        start: "top 60%"
      }
    });
  };

  return { init };
})();
