window.RakhiApp = window.RakhiApp || {};

/**
 * Stories Section Logic.
 * Uses gsap.matchMedia to handle horizontal scroll on desktop and vertical on mobile.
 */
window.RakhiApp.StoriesSection = (() => {
  const { $, $$ } = window.RakhiApp.DOMUtils;
  const { prefersReducedMotion } = window.RakhiApp.Detect;

  const init = () => {
    const storiesSection = $('.stories');
    const track = $('.stories__track');
    const panels = $$('.slide-panel'); // header + cards
    const cards = $$('.story-card');
    if (!track || !panels.length) return;

    const counter = $('.stories__counter');
    const currentNum = $('.stories__current');
    const nav = $('.stories__nav');
    const navDots = $$('.stories__nav-dot');
    const navLine = $('.stories__nav-line');

    const toggleUI = (show) => {
      if (show) {
        counter.classList.add('visible');
        nav.classList.add('visible');
        if (window.RakhiApp.EmojiRain) window.RakhiApp.EmojiRain.start();
      } else {
        counter.classList.remove('visible');
        nav.classList.remove('visible');
        if (window.RakhiApp.EmojiRain) window.RakhiApp.EmojiRain.stop();
      }
    };

    let mm = gsap.matchMedia();

    // ---- DESKTOP (Horizontal Scroll) ----
    mm.add("(min-width: 769px)", () => {
      // 1. Horizontal Scroll Tween
      const totalWidth = panels.length * window.innerWidth - window.innerWidth;
      
      const horizontalTween = gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: storiesSection,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => "+=" + totalWidth,
          onEnter: () => toggleUI(true),
          onLeave: () => toggleUI(false),
          onEnterBack: () => toggleUI(true),
          onLeaveBack: () => toggleUI(false)
        }
      });

      // 2. Individual Card Animations inside Horizontal Track
      cards.forEach((card, index) => {
        const imgWrapper = $('.story-card__image-wrapper', card);
        const img = $('.story-card__image', card);
        const emoji = $('.story-card__emoji', card);
        const title = $('.story-card__title', card);
        const paragraphs = $$('.story-card__text p', card);
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            containerAnimation: horizontalTween,
            start: "left center", // Trigger when card reaches center horizontally
            toggleActions: "play reverse play reverse",
            onEnter: () => updateNav(index),
            onEnterBack: () => updateNav(index)
          }
        });

        if (!prefersReducedMotion()) {
          tl.add(() => imgWrapper.classList.add('revealed'), 0);
          tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.5, ease: "power2.out" }, 0);
          tl.to(emoji, { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.5)" }, 0.2);
          tl.to(title, { opacity: 1, duration: 0.6 }, 0.4);
          tl.to(paragraphs, { opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: "power2.out" }, 0.5);
          
          // Horizontal Parallax on the image
          gsap.to(img, {
            x: "20%",
            ease: "none",
            scrollTrigger: {
              trigger: imgWrapper,
              containerAnimation: horizontalTween,
              start: "left right",
              end: "right left",
              scrub: true
            }
          });
        } else {
          tl.add(() => imgWrapper.classList.add('revealed'), 0);
          tl.to([emoji, title, ...paragraphs], { opacity: 1, y: 0, duration: 0.5 }, 0);
        }
      });

      // 3. Custom Speedometer Logic
      const speedCounter = $('#speed-counter');
      if (speedCounter) {
        ScrollTrigger.create({
          trigger: speedCounter.closest('.story-card'),
          containerAnimation: horizontalTween,
          start: "left center",
          onEnter: () => {
            gsap.to({ val: 0 }, {
              val: 160,
              duration: 2.5,
              ease: "power2.out",
              onUpdate: function() {
                speedCounter.innerText = Math.round(this.targets()[0].val);
              }
            });
          }
        });
      }

      // 4. Nav Dots Click (Scroll to horizontal offset)
      navDots.forEach((dot, index) => {
        dot.onclick = () => {
          // Calculate the scroll position needed to show this card
          // The track moves by 100vw per card, plus the header (index + 1)
          const offset = (index + 1) * window.innerWidth;
          window.RakhiApp.SmoothScroll.scrollTo(storiesSection.offsetTop + offset);
        };
      });
    });

    // ---- MOBILE (Vertical Scroll) ----
    mm.add("(max-width: 768px)", () => {
      ScrollTrigger.create({
        trigger: storiesSection,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: () => toggleUI(true),
        onLeave: () => toggleUI(false),
        onEnterBack: () => toggleUI(true),
        onLeaveBack: () => toggleUI(false)
      });

      cards.forEach((card, index) => {
        const imgWrapper = $('.story-card__image-wrapper', card);
        const img = $('.story-card__image', card);
        const emoji = $('.story-card__emoji', card);
        const title = $('.story-card__title', card);
        const paragraphs = $$('.story-card__text p', card);
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 60%",
            toggleActions: "play reverse play reverse",
            onEnter: () => updateNav(index),
            onEnterBack: () => updateNav(index)
          }
        });

        tl.add(() => imgWrapper.classList.add('revealed'), 0);
        tl.to([img, emoji, title, ...paragraphs], { opacity: 1, scale: 1, y: 0, stagger: 0.1, duration: 0.8 }, 0);
      });
    });

    const updateNav = (index) => {
      currentNum.innerText = `0${index + 1}`.slice(-2);
      navDots.forEach(dot => dot.classList.remove('active'));
      if (navDots[index]) navDots[index].classList.add('active');
      
      if (navLine) {
        const progress = (index / (cards.length - 1)) * 100;
        navLine.style.height = `${progress}%`;
      }
    };
  };

  return { init };
})();
