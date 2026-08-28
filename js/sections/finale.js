window.RakhiApp = window.RakhiApp || {};

/**
 * Finale Section Logic.
 * Photo collage stagger reveal, fireworks trigger.
 */
window.RakhiApp.FinaleSection = (() => {
  const { $, $$ } = window.RakhiApp.DOMUtils;

  const init = () => {
    // 1. Photo Collage Stagger
    const photos = $$('.finale__photo');
    if (photos.length) {
      ScrollTrigger.create({
        trigger: '.finale__collage',
        start: "top 70%",
        onEnter: () => {
          photos.forEach((photo, i) => {
            setTimeout(() => {
              photo.style.opacity = '1';
              photo.style.transform = `scale(1) rotate(${photo.style.getPropertyValue('--delay') || 0}deg)`;
            }, i * 150);
          });
        }
      });
    }

    // 2. Title and Message Reveal
    gsap.to('.finale__title', {
      opacity: 1,
      y: 0,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '.finale__message',
        start: "top 80%"
      }
    });

    gsap.to('.finale__tagline', {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: 0.5,
      scrollTrigger: {
        trigger: '.finale__message',
        start: "top 80%"
      }
    });

    // 3. Rocket Button / Fireworks
    const rocket = $('.finale__rocket');
    if (rocket) {
      ScrollTrigger.create({
        trigger: '.finale',
        start: "top 30%",
        onEnter: () => {
          rocket.classList.add('visible');
          if (window.RakhiApp.Fireworks) {
            window.RakhiApp.Fireworks.init('.finale__fireworks');
            window.RakhiApp.Fireworks.start();
            
            // Auto launch a beautiful sequence
            for(let i=0; i<8; i++) {
              setTimeout(() => window.RakhiApp.Fireworks.launch(), Math.random() * 2000 + 500);
            }
          }
        },
        onLeaveBack: () => {
          rocket.classList.remove('visible');
          if (window.RakhiApp.Fireworks) window.RakhiApp.Fireworks.stop();
        }
      });

      rocket.addEventListener('click', () => {
        window.RakhiApp.SmoothScroll.scrollTo(0, { duration: 2 });
        
        if (window.RakhiApp.Fireworks) {
          window.RakhiApp.Fireworks.start();
          for(let i=0; i<15; i++) {
            setTimeout(() => window.RakhiApp.Fireworks.launch(), Math.random() * 3000);
          }
        }
        
        if (window.RakhiApp.Confetti) {
          // Continuous wave
          let bursts = 0;
          const wave = setInterval(() => {
            window.RakhiApp.Confetti.fire(window.innerWidth/2 + (Math.random()*400 - 200), window.innerHeight, 50);
            bursts++;
            if (bursts > 10) clearInterval(wave);
          }, 300);
        }
      });
    }
  };

  return { init };
})();
