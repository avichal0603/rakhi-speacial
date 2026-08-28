window.RakhiApp = window.RakhiApp || {};

/**
 * Math utilities for animations, physics, and interactions.
 */
window.RakhiApp.MathUtils = {
  lerp: (start, end, factor) => {
    return start + (end - start) * factor;
  },
  
  clamp: (value, min, max) => {
    return Math.max(min, Math.min(max, value));
  },
  
  map: (value, inMin, inMax, outMin, outMax) => {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
  },
  
  distance: (x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  },
  
  randomRange: (min, max) => {
    return Math.random() * (max - min) + min;
  },
  
  randomInt: (min, max) => {
    return Math.floor(Math.random() * (max - min + 1) + min);
  },

  degToRad: (degrees) => {
    return degrees * (Math.PI / 180);
  },

  radToDeg: (radians) => {
    return radians * (180 / Math.PI);
  },

  /**
   * Simple spring physics calculator for one frame.
   * @param {number} current - Current position
   * @param {number} target - Target position
   * @param {number} velocity - Current velocity
   * @param {number} stiffness - Spring stiffness
   * @param {number} damping - Spring damping
   * @param {number} mass - Mass
   * @returns {Object} - New position and velocity
   */
  springPhysics: (current, target, velocity, stiffness = 0.15, damping = 0.7, mass = 1) => {
    const springForce = (target - current) * stiffness;
    const damperForce = velocity * damping;
    const acceleration = (springForce - damperForce) / mass;
    
    velocity += acceleration;
    current += velocity;
    
    return { position: current, velocity: velocity };
  },

  smoothDamp: (current, target, currentVelocity, smoothTime, maxSpeed, deltaTime) => {
    smoothTime = Math.max(0.0001, smoothTime);
    let num = 2 / smoothTime;
    let num2 = num * deltaTime;
    let num3 = 1 / (1 + num2 + 0.48 * num2 * num2 + 0.235 * num2 * num2 * num2);
    let num4 = current - target;
    let num5 = target;
    let num6 = maxSpeed * smoothTime;
    num4 = window.RakhiApp.MathUtils.clamp(num4, -num6, num6);
    target = current - num4;
    let num7 = (currentVelocity + num * num4) * deltaTime;
    currentVelocity = (currentVelocity - num * num7) * num3;
    let num8 = target + (num4 + num7) * num3;
    if (num5 - current > 0 == num8 > num5) {
      num8 = num5;
      currentVelocity = (num8 - num5) / deltaTime;
    }
    return { position: num8, velocity: currentVelocity };
  },

  normalize: (value, min, max) => {
    return (value - min) / (max - min);
  },

  wrap: (value, min, max) => {
    const range = max - min;
    return ((((value - min) % range) + range) % range) + min;
  },

  angleBetween: (x1, y1, x2, y2) => {
    return Math.atan2(y2 - y1, x2 - x1);
  },

  magnitude: (x, y) => {
    return Math.sqrt(x * x + y * y);
  },

  easeOutExpo: (t) => {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  },

  easeOutCubic: (t) => {
    return 1 - Math.pow(1 - t, 3);
  },

  easeOutElastic: (t) => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },

  easeInOutQuart: (t) => {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }
};

window.RakhiApp.Vector2 = class Vector2 {
  constructor(x = 0, y = x) {
    this.x = x;
    this.y = y;
  }

  add(v) {
    this.x += v.x;
    this.y += v.y;
    return this;
  }

  sub(v) {
    this.x -= v.x;
    this.y -= v.y;
    return this;
  }

  multiply(scalar) {
    this.x *= scalar;
    this.y *= scalar;
    return this;
  }

  magnitude() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  normalize() {
    const mag = this.magnitude();
    if (mag > 0) {
      this.x /= mag;
      this.y /= mag;
    }
    return this;
  }

  dot(v) {
    return this.x * v.x + this.y * v.y;
  }

  lerp(v, t) {
    this.x += (v.x - this.x) * t;
    this.y += (v.y - this.y) * t;
    return this;
  }
};
