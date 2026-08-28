window.RakhiApp = window.RakhiApp || {};

/**
 * Feature detection and capability profiling.
 */
window.RakhiApp.Detect = {
  prefersReducedMotion: () => {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  isTouchDevice: () => {
    return (
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      navigator.msMaxTouchPoints > 0
    );
  },

  isWebGLAvailable: () => {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  },

  isMobile: () => {
    return window.innerWidth <= 768;
  },

  isTablet: () => {
    return window.innerWidth > 768 && window.innerWidth <= 1024;
  },

  hasHighDPI: () => {
    return window.devicePixelRatio > 1;
  },

  supportsBackdropFilter: () => {
    return CSS.supports('-webkit-backdrop-filter', 'blur(2px)') || 
           CSS.supports('backdrop-filter', 'blur(2px)');
  },

  getBrowserInfo: () => {
    const ua = navigator.userAgent;
    let name = "Unknown";
    if (ua.indexOf("Firefox") > -1) name = "Firefox";
    else if (ua.indexOf("SamsungBrowser") > -1) name = "Samsung";
    else if (ua.indexOf("Opera") > -1 || ua.indexOf("OPR") > -1) name = "Opera";
    else if (ua.indexOf("Trident") > -1) name = "IE";
    else if (ua.indexOf("Edge") > -1) name = "Edge";
    else if (ua.indexOf("Chrome") > -1) name = "Chrome";
    else if (ua.indexOf("Safari") > -1) name = "Safari";
    return name;
  },

  /**
   * Returns 'high', 'medium', or 'low'
   * Used to scale particle counts and animation complexity.
   */
  getPerformanceLevel: () => {
    const { isMobile, isTouchDevice, prefersReducedMotion } = window.RakhiApp.Detect;
    
    if (prefersReducedMotion()) return 'low';
    if (isMobile() && isTouchDevice()) return 'low';
    if (isTouchDevice()) return 'medium'; // Tablet/some touch laptops
    
    // Desktop default
    return 'high';
  }
};
