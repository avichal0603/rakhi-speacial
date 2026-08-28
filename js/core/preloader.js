window.RakhiApp = window.RakhiApp || {};

/**
 * Preloader and Intro Sequence orchestrator.
 */
window.RakhiApp.Preloader = (() => {
  const { $, preloadImages } = window.RakhiApp.DOMUtils;
  let onCompleteCallback = null;

  const init = (callback) => {
    onCompleteCallback = callback;
    
    const preloader = $('.preloader');
    const percentEl = $('.preloader__percent');
    
    if (!preloader) {
      if (onCompleteCallback) onCompleteCallback();
      return;
    }

    // Start UI animations
    preloader.classList.add('animate');

    // Collect all images in the document
    const images = Array.from(document.querySelectorAll('img')).map(img => img.src);
    const total = images.length || 1;
    let loaded = 0;

    // Artificial delay to let the animation play out even if cached
    const startTime = Date.now();
    const minLoadTime = 2500; // 2.5 seconds minimum for cinematic feel

    // Simulate loading if no images
    if (images.length === 0) {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 5;
        percentEl.innerText = `${progress}%`;
        if (progress >= 100) {
          clearInterval(interval);
          checkComplete();
        }
      }, minLoadTime / 20);
    } else {
      // Real loading
      images.forEach(src => {
        const img = new Image();
        img.onload = img.onerror = () => {
          loaded++;
          const p = Math.round((loaded / total) * 100);
          percentEl.innerText = `${p}%`;
          if (loaded === total) {
            checkComplete();
          }
        };
        img.src = src;
      });
    }

    function checkComplete() {
      const elapsed = Date.now() - startTime;
      if (elapsed < minLoadTime) {
        setTimeout(exitPreloader, minLoadTime - elapsed);
      } else {
        exitPreloader();
      }
    }

    function exitPreloader() {
      preloader.classList.add('exit');
      
      // Trigger callback to start main app
      if (onCompleteCallback) onCompleteCallback();
      
      // Remove from DOM after exit animation completes
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 1500);
    }
  };

  return { init };
})();
