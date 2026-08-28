window.RakhiApp = window.RakhiApp || {};

/**
 * DOM manipulation and querying utilities.
 */
window.RakhiApp.DOMUtils = {
  $: (selector, parent = document) => {
    return parent.querySelector(selector);
  },
  
  $$: (selector, parent = document) => {
    return Array.from(parent.querySelectorAll(selector));
  },
  
  create: (tag, className = '', attributes = {}) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    for (const [key, value] of Object.entries(attributes)) {
      if (key === 'innerHTML') {
        el.innerHTML = value;
      } else {
        el.setAttribute(key, value);
      }
    }
    return el;
  },
  
  getOffset: (element) => {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
      height: rect.height
    };
  },
  
  getViewportPosition: (element) => {
    return element.getBoundingClientRect();
  },
  
  isInViewport: (element, threshold = 0) => {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    return (
      rect.top <= windowHeight + threshold &&
      rect.bottom >= -threshold
    );
  },
  
  addEventListenerMulti: (element, events, handler) => {
    events.split(' ').forEach(e => element.addEventListener(e, handler));
  },
  
  debounce: (func, wait) => {
    let timeout;
    return function(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  },
  
  throttle: (func, limit) => {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },
  
  getMousePosition: (event) => {
    return {
      x: event.clientX || (event.touches && event.touches[0].clientX) || 0,
      y: event.clientY || (event.touches && event.touches[0].clientY) || 0
    };
  },
  
  getScrollPercent: () => {
    const h = document.documentElement;
    const b = document.body;
    const st = 'scrollTop';
    const sh = 'scrollHeight';
    return (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight) * 100;
  },

  splitTextIntoLines: (element) => {
    // Simple naive splitting (for production, SplitText is better, but this works for basic setup)
    const text = element.innerHTML.trim();
    // Assuming <p> tags or simple splits. Here we wrap words.
    // If we just want to wrap the whole content in a line:
    if (!element.classList.contains('reveal-text')) {
      element.classList.add('reveal-text');
    }
    const html = `<span class="line"><span class="line-inner">${text}</span></span>`;
    element.innerHTML = html;
    return window.RakhiApp.DOMUtils.$('.line-inner', element);
  },

  splitTextIntoChars: (element) => {
    const text = element.innerText;
    element.innerHTML = '';
    const chars = [];
    for (let i = 0; i < text.length; i++) {
      if (text[i] === ' ') {
        element.appendChild(document.createTextNode(' '));
      } else if (text[i] === '\n') {
        element.appendChild(document.createElement('br'));
      } else {
        const span = document.createElement('span');
        span.className = 'char';
        span.innerText = text[i];
        span.style.display = 'inline-block';
        element.appendChild(span);
        chars.push(span);
      }
    }
    return chars;
  },

  preloadImage: (src) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  },

  preloadImages: (sources) => {
    return Promise.all(sources.map(src => window.RakhiApp.DOMUtils.preloadImage(src)));
  }
};
