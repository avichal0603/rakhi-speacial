window.RakhiApp = window.RakhiApp || {};

/**
 * Hero Section logic.
 */
window.RakhiApp.HeroSection = (() => {
  const { $, splitTextIntoChars, getMousePosition, getViewportPosition } = window.RakhiApp.DOMUtils;
  const { map, lerp } = window.RakhiApp.MathUtils;
  const { isTouchDevice, prefersReducedMotion } = window.RakhiApp.Detect;

  let imgContainer, img;
  let mouse = { x: 0, y: 0 };
  let current = { x: 0, y: 0 };
  let isActive = true;

  const init = () => {
    // 1. Initial Reveal Animations
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Rakhi Icon
    tl.to('.hero__rakhi-icon', { opacity: 1, y: 0, duration: 1, delay: 0.2 });

    // Title Split Text
    const title = $('.hero__title-name');
    if (title && !prefersReducedMotion()) {
      const chars = splitTextIntoChars(title);
      tl.to($('.hero__title'), { opacity: 1, duration: 0.5 }, "-=0.5");
      gsap.set(chars, { opacity: 0, y: 50, rotateX: -90, scale: 0.8 });
      tl.to(chars, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        stagger: 0.05,
        duration: 1.5,
        ease: "back.out(1.5)",
        transformOrigin: "50% 50% -50px"
      }, "-=0.3");
    } else {
      tl.to('.hero__title', { opacity: 1, duration: 1 }, "-=0.5");
    }

    // Subtitle typewriter cursor
    tl.to('.hero__subtitle', { opacity: 1, duration: 1 }, "-=0.4");
    
    // Typewriter effect logic
    setTimeout(typewriterEffect, 1500);

    // Image reveal
    tl.to('.hero__image-container', {
      opacity: 1,
      duration: 0.1
    }, "-=0.5");
    
    tl.add(() => {
      const el = $('.hero__image');
      if (el) el.classList.add('revealed');
    }, "-=0.4");

    // Scroll Indicator
    tl.to('.hero__scroll-indicator', { opacity: 1, duration: 1 }, "+=0.5");

    // 2. 3D Tilt Effect on Image
    if (!isTouchDevice() && !prefersReducedMotion()) {
      imgContainer = $('.hero__image-container');
      img = $('.hero__image');
      if (imgContainer) {
        window.addEventListener('mousemove', onMouseMove);
        gsap.ticker.add(renderTilt);
      }
    }

    // 3. ScrollTrigger to pause animations when out of view
    ScrollTrigger.create({
      trigger: '.hero',
      start: "top bottom",
      end: "bottom top",
      onLeave: () => isActive = false,
      onEnterBack: () => isActive = true
    });
  };

  const onMouseMove = (e) => {
    if (!isActive) return;
    const { x, y } = getMousePosition(e);
    mouse.x = x;
    mouse.y = y;
  };

  const renderTilt = () => {
    if (!isActive || !imgContainer) return;

    current.x = lerp(current.x, mouse.x, 0.05);
    current.y = lerp(current.y, mouse.y, 0.05);

    const bounds = getViewportPosition(imgContainer);
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;

    const rotateX = map(current.y - centerY, -window.innerHeight/2, window.innerHeight/2, 10, -10);
    const rotateY = map(current.x - centerX, -window.innerWidth/2, window.innerWidth/2, -15, 15);

    imgContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const typewriterEffect = () => {
    const el = $('.hero__subtitle .text');
    if (!el) return;
    const text = "A small attempt to write the most premium code for the best sister...";
    el.innerText = '';
    let i = 0;
    
    const type = () => {
      if (i < text.length) {
        el.innerText += text.charAt(i);
        i++;
        setTimeout(type, window.RakhiApp.MathUtils.randomRange(30, 80));
      }
    };
    type();
  };

  return { init };
})();
