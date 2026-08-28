/**
 * RakhiApp - Main Orchestrator (Serene Theme)
 * 
 * Flow:
 * 1. Opening Ceremony (grand entrance with rakhi tying, gift box, widgets)
 * 2. Preloader (image preloading with cinematic counter)
 * 3. Main App (hero, stories, gallery, letter, finale)
 * 
 * Wires all core systems, effects, and sections together.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Ensure namespace exists
  const App = window.RakhiApp;

  // Global variables
  App.state = {
    isLoaded: false,
    currentSection: 'hero'
  };

  // 1. Initialize Core Systems (Independent of DOM Readiness)
  if (App.Detect.getPerformanceLevel() !== 'low') {
    App.Cursor.init();
    App.Magnetic.init();
  }
  
  App.SmoothScroll.init();

  // 2. Start with Opening Ceremony
  if (App.OpeningCeremony && App.Detect.getPerformanceLevel() !== 'low') {
    App.OpeningCeremony.init(() => {
      // After opening ceremony, run preloader
      initPreloader();
    });
  } else {
    // Fallback: skip opening, go straight to preloader
    const openingEl = document.querySelector('.opening-ceremony');
    if (openingEl) openingEl.style.display = 'none';
    initPreloader();
  }

  function initPreloader() {
    App.Preloader.init(() => {
      startApp();
    });
  }

  function startApp() {
    App.state.isLoaded = true;

    // 3. Initialize Global Effects
    if (App.FilmGrain) App.FilmGrain.init();
    if (App.AmbientParticles) App.AmbientParticles.init();
    if (App.SparkleTrail) App.SparkleTrail.init();
    if (App.ColorShift) App.ColorShift.init();

    // 4. Initialize Sections
    if (App.HeroSection) App.HeroSection.init();
    if (App.StoriesSection) App.StoriesSection.init();
    if (App.GallerySection) App.GallerySection.init();
    if (App.LetterSection) App.LetterSection.init();
    if (App.FinaleSection) App.FinaleSection.init();

    // 5. Initialize Parallax (after all elements are in DOM and positioned)
    setTimeout(() => {
      if (App.Parallax) App.Parallax.init();
      ScrollTrigger.refresh();
    }, 100);

    // Global resize handler
    window.addEventListener('resize', App.DOMUtils.debounce(() => {
      ScrollTrigger.refresh();
      if (App.Magnetic) App.Magnetic.refresh();
    }, 250));

    // Fire celebratory confetti on first load
    setTimeout(() => {
      if (App.Confetti) {
        App.Confetti.fire(window.innerWidth / 2, window.innerHeight * 0.3, 80);
      }
    }, 800);
  }
});
