window.RakhiApp = window.RakhiApp || {};

/**
 * Emoji rain effect for the stories section.
 */
window.RakhiApp.EmojiRain = (() => {
  const { create, $ } = window.RakhiApp.DOMUtils;
  const { randomRange } = window.RakhiApp.MathUtils;
  const { prefersReducedMotion } = window.RakhiApp.Detect;

  let container;
  let isActive = false;
  let emojis = ['😂', '🚗', '📚', '🎁', '🥺', '❤️', '💻'];

  const init = () => {
    if (prefersReducedMotion()) return;
    
    container = $('.emoji-rain-container');
    if (!container) {
      container = create('div', 'emoji-rain-container');
      document.body.appendChild(container);
    }
  };

  const drop = (emojiSet = emojis) => {
    if (!container || prefersReducedMotion()) return;
    
    const emoji = emojiSet[Math.floor(Math.random() * emojiSet.length)];
    const el = create('div', 'emoji-rain-drop');
    el.innerText = emoji;
    
    const size = randomRange(1.5, 3);
    const startX = randomRange(0, 100); // VW
    const duration = randomRange(4, 8);
    
    Object.assign(el.style, {
      left: `${startX}vw`,
      fontSize: `${size}rem`,
      animationDuration: `${duration}s`,
      filter: `blur(${randomRange(0, 2)}px)` // Depth of field
    });
    
    container.appendChild(el);
    
    // Remove after animation
    setTimeout(() => {
      if (el.parentNode === container) {
        el.remove();
      }
    }, duration * 1000);
  };

  const start = (customEmojis) => {
    if (isActive) return;
    isActive = true;
    
    const loop = () => {
      if (!isActive) return;
      drop(customEmojis);
      setTimeout(loop, randomRange(200, 800));
    };
    loop();
  };

  const stop = () => {
    isActive = false;
  };

  return { init, start, stop, drop };
})();
