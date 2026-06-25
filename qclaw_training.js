/**
 * QClaw Training Slide Deck — Interactive Engine
 * Particles + Circuit SVG + Theme Toggle + Slide Navigation
 */

/* ═══════════════════════════════════════════════════════════
   1. Particle Network (Canvas)
   ═══════════════════════════════════════════════════════════ */
class ParticleNetwork {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 150 };
    this.resize();
    this.init();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.w = this.canvas.width;
    this.h = this.canvas.height;
  }

  init() {
    this.particles = [];
    const count = Math.min(Math.floor((this.w * this.h) / 12000), 120);
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1,
        baseRadius: Math.random() * 2 + 1,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.init();
    });
    window.addEventListener('mousemove', e => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.w, this.h);
    const isDark = document.body.classList.contains('dark');
    const particleColor = isDark ? 'rgba(167, 139, 250, 0.8)' : 'rgba(124, 58, 237, 0.6)';
    const lineColor = isDark ? 'rgba(124, 58, 237, 0.12)' : 'rgba(124, 58, 237, 0.08)';

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.03;
      p.radius = p.baseRadius + Math.sin(p.pulse) * 0.5;

      if (p.x < 0 || p.x > this.w) p.vx *= -1;
      if (p.y < 0 || p.y > this.h) p.vy *= -1;

      // Mouse interaction
      if (this.mouse.x !== null) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          p.x -= dx * force * 0.02;
          p.y -= dy * force * 0.02;
        }
      }

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = particleColor;
      this.ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = lineColor;
          this.ctx.lineWidth = 1 - dist / 140;
          this.ctx.stroke();
        }
      }
    }
    requestAnimationFrame(() => this.animate());
  }
}

/* ═══════════════════════════════════════════════════════════
   2. Circuit Background SVG Generator
   ═══════════════════════════════════════════════════════════ */
class CircuitBackground {
  constructor(svg) {
    this.svg = svg;
    this.generate();
  }

  generate() {
    this.svg.innerHTML = '';
    const w = window.innerWidth;
    const h = window.innerHeight;
    const nodes = [];
    const nodeCount = Math.floor((w * h) / 40000);

    // Generate random nodes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        connections: 0
      });
    }

    // Draw connections
    const drawnPairs = new Set();
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      for (let j = 0; j < nodes.length; j++) {
        if (i === j) continue;
        const pair = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (drawnPairs.has(pair)) continue;
        const n2 = nodes[j];
        const dx = n.x - n2.x;
        const dy = n.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 250 && n.connections < 3 && n2.connections < 3) {
          drawnPairs.add(pair);
          n.connections++;
          n2.connections++;
          this.drawPath(n, n2);
        }
      }
    }

    // Draw nodes
    for (const n of nodes) {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', n.x);
      circle.setAttribute('cy', n.y);
      circle.setAttribute('r', 2);
      circle.setAttribute('class', 'circuit-node');
      this.svg.appendChild(circle);
    }
  }

  drawPath(n1, n2) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    // L-shaped path (circuit style)
    const midX = (n1.x + n2.x) / 2;
    const d = `M ${n1.x} ${n1.y} L ${midX} ${n1.y} L ${midX} ${n2.y} L ${n2.x} ${n2.y}`;
    path.setAttribute('d', d);
    path.setAttribute('class', 'circuit-path');
    const len = Math.abs(n1.x - n2.x) + Math.abs(n1.y - n2.y);
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    path.style.animation = `dashFlow ${3 + Math.random() * 4}s linear infinite`;
    path.style.animationDelay = `${Math.random() * 3}s`;
    this.svg.appendChild(path);
  }
}

/* ═══════════════════════════════════════════════════════════
   3. Theme Manager
   ═══════════════════════════════════════════════════════════ */
class ThemeManager {
  constructor() {
    this.btn = document.getElementById('theme-toggle');
    this.body = document.body;
    this.load();
    this.bind();
  }

  load() {
    const saved = localStorage.getItem('qclaw-theme');
    if (saved) {
      this.body.classList.remove('dark', 'light');
      this.body.classList.add(saved);
    } else {
      this.body.classList.add('dark');
    }
    this.updateIcon();
  }

  bind() {
    this.btn.addEventListener('click', () => {
      const isDark = this.body.classList.contains('dark');
      this.body.classList.remove('dark', 'light');
      this.body.classList.add(isDark ? 'light' : 'dark');
      localStorage.setItem('qclaw-theme', isDark ? 'light' : 'dark');
      this.updateIcon();
    });
  }

  updateIcon() {
    const isDark = this.body.classList.contains('dark');
    this.btn.innerHTML = isDark ? this.sunSVG() : this.moonSVG();
  }

  sunSVG() {
    return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`;
  }

  moonSVG() {
    return `<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor"/></svg>`;
  }
}

/* ═══════════════════════════════════════════════════════════
   4. Slide Deck Controller
   ═══════════════════════════════════════════════════════════ */
class SlideDeck {
  constructor() {
    this.slides = document.querySelectorAll('.slide');
    this.dotsContainer = document.getElementById('nav-dots');
    this.progress = document.getElementById('progress-bar');
    this.current = 0;
    this.total = this.slides.length;
    this.isAnimating = false;
    this.touchStartY = 0;
    this.buildDots();       // 动态生成导航点
    this.dots = document.querySelectorAll('.nav-dot');
    this.bind();
    this.goTo(0);
  }

  buildDots() {
    if (!this.dotsContainer) return;
    this.dotsContainer.innerHTML = '';
    for (let i = 0; i < this.total; i++) {
      const dot = document.createElement('div');
      dot.className = 'nav-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => this.goTo(i));
      this.dotsContainer.appendChild(dot);
    }
  }

  bind() {
    // Keyboard
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        this.next();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        this.prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        this.goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        this.goTo(this.total - 1);
      }
    });

    // Mouse wheel
    let wheelTimeout;
    document.addEventListener('wheel', e => {
      if (this.isAnimating) return;
      clearTimeout(wheelTimeout);
      wheelTimeout = setTimeout(() => {
        if (e.deltaY > 30) this.next();
        else if (e.deltaY < -30) this.prev();
      }, 50);
    }, { passive: true });

    // Touch
    document.addEventListener('touchstart', e => {
      this.touchStartY = e.touches[0].clientY;
    }, { passive: true });

    document.addEventListener('touchend', e => {
      const diff = this.touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 50) {
        if (diff > 0) this.next();
        else this.prev();
      }
    }, { passive: true });
  }

  goTo(index) {
    if (index < 0 || index >= this.total || this.isAnimating || index === this.current) return;
    this.isAnimating = true;

    // Remove active from current
    this.slides[this.current].classList.remove('active');
    this.slides[this.current].classList.add(index > this.current ? 'prev' : 'next');
    if (this.dots[this.current]) this.dots[this.current].classList.remove('active');

    this.current = index;

    // Add active to new
    this.slides[this.current].classList.remove('prev', 'next');
    this.slides[this.current].classList.add('active');
    if (this.dots[this.current]) this.dots[this.current].classList.add('active');

    // Update progress
    if (this.progress) this.progress.style.width = `${((this.current + 1) / this.total) * 100}%`;

    // Reset animation flag
    setTimeout(() => {
      this.isAnimating = false;
    }, 600);

    // Animate elements inside new slide
    this.animateSlideContent();
  }

  animateSlideContent() {
    const active = this.slides[this.current];
    const animatables = active.querySelectorAll('.animate-fade-in-up, .animate-fade-in, .animate-slide-left, .animate-slide-right');
    animatables.forEach(el => {
      el.style.animation = 'none';
      el.offsetHeight; // trigger reflow
      el.style.animation = '';
    });
  }

  next() {
    if (this.current < this.total - 1) this.goTo(this.current + 1);
  }

  prev() {
    if (this.current > 0) this.goTo(this.current - 1);
  }
}

/* ═══════════════════════════════════════════════════════════
   5. Screenshot Mask Animation
   ═══════════════════════════════════════════════════════════ */
class ScreenshotAnimator {
  constructor() {
    this.observe();
  }

  observe() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('screenshot-mask');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.screenshot-frame').forEach(el => observer.observe(el));
  }
}

/* ═══════════════════════════════════════════════════════════
   6. Date Stamp
   ═══════════════════════════════════════════════════════════ */
function updateDateStamp() {
  const el = document.getElementById('date-stamp');
  if (!el) return;
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  el.textContent = `${y}-${m}-${d} ${hh}:${mm}`;
}

/* ═══════════════════════════════════════════════════════════
   7. Initialize
   ═══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('particle-canvas');
  if (canvas) new ParticleNetwork(canvas);

  const svg = document.getElementById('circuit-svg');
  if (svg) new CircuitBackground(svg);

  new ThemeManager();
  new SlideDeck();
  new ScreenshotAnimator();
  updateDateStamp();
  setInterval(updateDateStamp, 60000);

  // Regenerate circuit on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (svg) new CircuitBackground(svg);
    }, 300);
  });
});
