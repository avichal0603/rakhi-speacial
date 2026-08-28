window.RakhiApp = window.RakhiApp || {};

/**
 * Opening Ceremony — The Grand Entrance
 * 
 * A cinematic multi-phase opening sequence:
 * Phase 1: Rakhi thread draws itself (SVG path animation)
 * Phase 2: Ornament jewels crystallize in
 * Phase 3: Sparkle burst + particle explosion
 * Phase 4: Gift box slides up, lid pops open, items float out
 * Phase 5: Glassmorphic widget cards fly in with spring physics
 * Phase 6: Final message fades in with character-by-character reveal
 * Phase 7: Entire ceremony dissolves with a radial wipe
 * 
 * Every single frame is GSAP-orchestrated for 60fps buttery smoothness.
 */
window.RakhiApp.OpeningCeremony = (() => {
  const { $, $$, create } = window.RakhiApp.DOMUtils;
  const { randomRange } = window.RakhiApp.MathUtils;
  const { prefersReducedMotion } = window.RakhiApp.Detect;

  let container;
  let masterTimeline;
  let isComplete = false;
  let onCompleteCallback = null;

  const init = (callback) => {
    onCompleteCallback = callback;

    // Skip for reduced motion
    if (prefersReducedMotion()) {
      if (onCompleteCallback) onCompleteCallback();
      return;
    }

    container = $('.opening-ceremony');
    if (!container) {
      if (onCompleteCallback) onCompleteCallback();
      return;
    }

    // Make body non-scrollable during ceremony
    document.body.style.overflow = 'hidden';

    // Build the SVG rakhi scene
    buildRakhiSVG();

    // Setup skip button
    const skipBtn = $('.opening__skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', skipCeremony);
    }

    // Start the grand timeline
    masterTimeline = gsap.timeline({
      onComplete: exitCeremony,
      defaults: { ease: "power3.out" }
    });

    // Phase 0: Fade in background orbs
    phaseOrbs();

    // Phase 1: Draw the rakhi thread
    phaseDrawThread();

    // Phase 2: Crystallize ornament
    phaseCrystallize();

    // Phase 3: Sparkle burst
    phaseSparkles();

    // Phase 4: Gift box
    phaseGiftBox();

    // Phase 5: Widget cards
    phaseWidgets();

    // Phase 6: Final message
    phaseFinalMessage();

    // Phase 7: Hold, then auto-exit
    masterTimeline.add(() => {}, "+=1.5");
  };

  /* ----------------------------------------------------------------
     BUILD THE RAKHI SVG SCENE
     ---------------------------------------------------------------- */
  const buildRakhiSVG = () => {
    const scene = $('.opening__rakhi-scene');
    if (!scene) return;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 500 350');
    svg.setAttribute('class', 'opening__rakhi-svg');
    svg.setAttribute('fill', 'none');

    // Main thread paths — elegant flowing curves
    const threadPaths = [
      // Left thread flowing to center
      'M 20,175 C 60,160 100,140 140,155 C 180,170 200,180 220,175',
      // Right thread flowing to center  
      'M 480,175 C 440,190 400,210 360,195 C 320,180 300,170 280,175',
      // Secondary interweaving threads
      'M 20,175 C 70,195 120,180 170,170 C 200,163 220,168 240,175',
      'M 480,175 C 430,155 380,170 330,180 C 300,187 280,182 260,175',
    ];

    threadPaths.forEach((d, i) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', i < 2 ? 'opening__thread' : 'opening__thread opening__thread--gold');
      svg.appendChild(path);
    });

    // Center ornament — multi-layered mandala
    const cx = 250, cy = 175;

    // Outer ring
    const outerRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    outerRing.setAttribute('cx', cx); outerRing.setAttribute('cy', cy);
    outerRing.setAttribute('r', '45');
    outerRing.setAttribute('class', 'opening__ornament');
    outerRing.setAttribute('stroke', '#D4899B');
    svg.appendChild(outerRing);

    // Inner ring
    const innerRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    innerRing.setAttribute('cx', cx); innerRing.setAttribute('cy', cy);
    innerRing.setAttribute('r', '30');
    innerRing.setAttribute('class', 'opening__ornament');
    innerRing.setAttribute('stroke', '#C4956A');
    svg.appendChild(innerRing);

    // Mandala petals (8 petals)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const x1 = cx + Math.cos(angle) * 20;
      const y1 = cy + Math.sin(angle) * 20;
      const x2 = cx + Math.cos(angle) * 42;
      const y2 = cy + Math.sin(angle) * 42;
      const cp1x = cx + Math.cos(angle + 0.3) * 35;
      const cp1y = cy + Math.sin(angle + 0.3) * 35;
      const cp2x = cx + Math.cos(angle - 0.3) * 35;
      const cp2y = cy + Math.sin(angle - 0.3) * 35;

      const petal = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      petal.setAttribute('d', `M ${x1},${y1} Q ${cp1x},${cp1y} ${x2},${y2} Q ${cp2x},${cp2y} ${x1},${y1}`);
      petal.setAttribute('class', 'opening__ornament');
      petal.setAttribute('stroke', i % 2 === 0 ? '#D4899B' : '#B0C4DE');
      svg.appendChild(petal);
    }

    // Center filled circle
    const centerFill = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    centerFill.setAttribute('cx', cx); centerFill.setAttribute('cy', cy);
    centerFill.setAttribute('r', '12');
    centerFill.setAttribute('class', 'opening__ornament-fill');
    centerFill.setAttribute('fill', '#D4899B');
    svg.appendChild(centerFill);

    // Center gem (star shape)
    const starPoints = [];
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 10 : 5;
      starPoints.push(`${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`);
    }
    const star = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    star.setAttribute('points', starPoints.join(' '));
    star.setAttribute('class', 'opening__gem');
    star.setAttribute('fill', '#E8C9A8');
    svg.appendChild(star);

    // Sparkle dots around the ornament
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const r = 55 + Math.random() * 15;
      const sparkle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      sparkle.setAttribute('cx', cx + Math.cos(angle) * r);
      sparkle.setAttribute('cy', cy + Math.sin(angle) * r);
      sparkle.setAttribute('r', 2 + Math.random() * 2);
      sparkle.setAttribute('class', 'opening__sparkle');
      sparkle.setAttribute('fill', i % 3 === 0 ? '#D4899B' : i % 3 === 1 ? '#B0C4DE' : '#C4956A');
      svg.appendChild(sparkle);
    }

    scene.appendChild(svg);
  };

  /* ----------------------------------------------------------------
     PHASE 0: BACKGROUND ORBS
     ---------------------------------------------------------------- */
  const phaseOrbs = () => {
    const orbs = $$('.opening__orb');
    masterTimeline.to(orbs, {
      opacity: 1,
      duration: 2,
      stagger: 0.3,
      ease: "power2.out"
    }, 0);
  };

  /* ----------------------------------------------------------------
     PHASE 1: DRAW THE THREAD
     SVG stroke-dashoffset animation — the thread "ties" itself
     ---------------------------------------------------------------- */
  const phaseDrawThread = () => {
    const threads = $$('.opening__thread');
    
    // Calculate real path lengths
    threads.forEach(thread => {
      const length = thread.getTotalLength();
      thread.style.strokeDasharray = length;
      thread.style.strokeDashoffset = length;
    });

    masterTimeline.to(threads, {
      strokeDashoffset: 0,
      duration: 2.5,
      stagger: 0.15,
      ease: "power2.inOut"
    }, 0.5);
  };

  /* ----------------------------------------------------------------
     PHASE 2: CRYSTALLIZE THE ORNAMENT
     Circles, petals, and gem elements appear sequentially
     ---------------------------------------------------------------- */
  const phaseCrystallize = () => {
    const ornaments = $$('.opening__ornament');
    const fills = $$('.opening__ornament-fill');
    const gems = $$('.opening__gem');

    // Ornament stroke drawing
    ornaments.forEach(el => {
      const length = el.getTotalLength ? el.getTotalLength() : 500;
      el.style.strokeDasharray = length;
      el.style.strokeDashoffset = length;
    });

    masterTimeline.to(ornaments, {
      strokeDashoffset: 0,
      duration: 1.8,
      stagger: 0.08,
      ease: "power3.inOut"
    }, 2.2);

    // Fill fade in
    masterTimeline.to(fills, {
      opacity: 0.6,
      scale: 1,
      duration: 0.8,
      ease: "back.out(2)"
    }, 3.5);

    // Gem pop in with elastic
    masterTimeline.to(gems, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)"
    }, 3.8);
  };

  /* ----------------------------------------------------------------
     PHASE 3: SPARKLE BURST
     12 sparkle dots radiate outward from the center
     ---------------------------------------------------------------- */
  const phaseSparkles = () => {
    const sparkles = $$('.opening__sparkle');

    masterTimeline.to(sparkles, {
      opacity: 1,
      duration: 0.3,
      stagger: {
        each: 0.05,
        from: "random"
      },
      ease: "power2.out"
    }, 4.0);

    // Pulse animation
    masterTimeline.to(sparkles, {
      scale: 1.5,
      opacity: 0.8,
      duration: 0.6,
      stagger: { each: 0.04, from: "random", repeat: 1, yoyo: true },
      ease: "sine.inOut"
    }, 4.3);

    // Fire DOM particle burst from center
    masterTimeline.add(() => {
      fireParticleBurst(window.innerWidth / 2, window.innerHeight * 0.35, 40);
    }, 4.2);
  };

  /* ----------------------------------------------------------------
     PHASE 4: GIFT BOX ENTRANCE + LID OPENING
     Box slides up, wobbles, then lid swings open, items fly out
     ---------------------------------------------------------------- */
  const phaseGiftBox = () => {
    const box = $('.opening__giftbox');
    if (!box) return;

    const lid = $('.giftbox__lid');
    const ribbonL = $('.giftbox__ribbon-left');
    const ribbonR = $('.giftbox__ribbon-right');
    const revealItems = $$('.giftbox__reveal-item');
    const reveal = $('.giftbox__reveal');

    // Box entrance with bounce
    masterTimeline.to(box, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: "back.out(1.7)"
    }, 5.0);

    // Subtle hover/wobble
    masterTimeline.to(box, {
      rotation: 2,
      duration: 0.3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: 3
    }, 5.8);

    // Lid opening — swings backward with 3D rotation
    masterTimeline.to(lid, {
      rotateX: -120,
      y: -30,
      duration: 1,
      ease: "back.out(1.5)"
    }, 6.5);

    // Ribbons fly off
    masterTimeline.to(ribbonL, {
      rotation: -60,
      y: -40,
      x: -30,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    }, 6.5);

    masterTimeline.to(ribbonR, {
      rotation: 60,
      y: -40,
      x: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    }, 6.5);

    // Items pop out of box
    if (reveal) {
      masterTimeline.to(reveal, {
        opacity: 1,
        duration: 0.1
      }, 7.0);

      masterTimeline.to(revealItems, {
        opacity: 1,
        y: -60,
        scale: 1.2,
        duration: 0.8,
        stagger: 0.12,
        ease: "back.out(2)"
      }, 7.0);

      // Items float up and fade
      masterTimeline.to(revealItems, {
        y: -120,
        opacity: 0,
        scale: 0.8,
        duration: 1.2,
        stagger: 0.1,
        ease: "power2.in"
      }, 7.8);
    }

    // Box exit
    masterTimeline.to(box, {
      opacity: 0,
      y: 30,
      scale: 0.8,
      duration: 0.6,
      ease: "power2.in"
    }, 8.5);
  };

  /* ----------------------------------------------------------------
     PHASE 5: WIDGET CARDS FLY IN
     Glassmorphic info cards spring in from various directions
     ---------------------------------------------------------------- */
  const phaseWidgets = () => {
    const widgetContainer = $('.opening__widgets');
    const widgets = $$('.opening__widget');
    if (!widgets.length) return;

    masterTimeline.to(widgetContainer, {
      opacity: 1,
      duration: 0.3
    }, 8.0);

    // Each widget flies in from a different direction
    widgets.forEach((widget, i) => {
      const directions = [
        { x: -80, y: 40, rotation: -8 },
        { x: 60, y: -30, rotation: 5 },
        { x: -40, y: -50, rotation: -3 },
        { x: 70, y: 20, rotation: 7 },
      ];
      const d = directions[i % directions.length];

      gsap.set(widget, { x: d.x, y: d.y, rotation: d.rotation, scale: 0.7, opacity: 0 });
    });

    masterTimeline.to(widgets, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      opacity: 1,
      duration: 0.8,
      stagger: 0.12,
      ease: "back.out(1.8)"
    }, 8.2);

    // Widgets subtle float
    widgets.forEach((widget, i) => {
      masterTimeline.to(widget, {
        y: `-=${3 + i * 2}`,
        duration: 1.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: 1
      }, 9.0);
    });

    // Widgets exit
    masterTimeline.to(widgets, {
      opacity: 0,
      y: -20,
      scale: 0.95,
      duration: 0.5,
      stagger: 0.06,
      ease: "power2.in"
    }, 10.5);
  };

  /* ----------------------------------------------------------------
     PHASE 6: FINAL MESSAGE REVEAL
     Character-by-character typewriter with glow
     ---------------------------------------------------------------- */
  const phaseFinalMessage = () => {
    const message = $('.opening__message');
    if (!message) return;

    const title = message.querySelector('h2');
    const subtitle = message.querySelector('p');
    const nameSpan = title ? title.querySelector('span') : null;

    masterTimeline.to(message, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    }, 10.0);

    // Name glow pulse
    if (nameSpan) {
      masterTimeline.to(nameSpan, {
        textShadow: "0 0 30px rgba(212,137,155,0.5), 0 0 60px rgba(212,137,155,0.25)",
        duration: 1,
        ease: "sine.inOut",
        yoyo: true,
        repeat: 2
      }, 10.5);
    }
  };

  /* ----------------------------------------------------------------
     PARTICLE BURST UTILITY
     Creates DOM-based particles that explode from a point
     ---------------------------------------------------------------- */
  const fireParticleBurst = (x, y, count) => {
    const colors = ['#D4899B', '#B0C4DE', '#C8B8D8', '#C4956A', '#F2D0D6', '#AECCE4'];

    for (let i = 0; i < count; i++) {
      const particle = create('div', 'opening__particle');
      const size = randomRange(3, 8);
      const angle = randomRange(0, Math.PI * 2);
      const velocity = randomRange(60, 200);
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;

      Object.assign(particle.style, {
        left: `${x}px`,
        top: `${y}px`,
        width: `${size}px`,
        height: `${size}px`,
        background: colors[Math.floor(Math.random() * colors.length)],
        boxShadow: `0 0 ${size * 2}px ${particle.style.background}`
      });

      container.appendChild(particle);

      gsap.to(particle, {
        x: tx,
        y: ty,
        opacity: 0,
        scale: 0,
        duration: randomRange(0.8, 2),
        ease: "power2.out",
        onComplete: () => particle.remove()
      });
    }
  };

  /* ----------------------------------------------------------------
     SKIP & EXIT
     ---------------------------------------------------------------- */
  const skipCeremony = () => {
    if (isComplete) return;
    if (masterTimeline) {
      masterTimeline.kill();
    }
    exitCeremony();
  };

  const exitCeremony = () => {
    if (isComplete) return;
    isComplete = true;

    // Fire a final burst
    fireParticleBurst(window.innerWidth / 2, window.innerHeight / 2, 60);

    // Radial wipe exit
    container.classList.add('exit');

    // Restore scrolling
    setTimeout(() => {
      document.body.style.overflow = '';
    }, 500);

    // Trigger callback
    setTimeout(() => {
      if (onCompleteCallback) onCompleteCallback();
    }, 600);

    // Remove from DOM
    setTimeout(() => {
      container.style.display = 'none';
    }, 2000);
  };

  return { init, skip: skipCeremony };
})();
