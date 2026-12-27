/* ==========================================================================
   Flower Personal Dashboard — Futuristic FX & Custom Cursor Engine
   Zero-dependency, 60fps rAF, desktop fine-pointer aware, reduced-motion safe
   ========================================================================== */
(function () {
  'use strict';

  const THEMES = {
    aurora:  { name: 'Cyber Aurora',   metaColor: '#040814', rgb1: '56, 189, 248',  rgb2: '129, 140, 248' },
    quantum: { name: 'Gold Quantum',   metaColor: '#07060b', rgb1: '251, 191, 36',  rgb2: '249, 115, 22'  },
    emerald: { name: 'Matrix Emerald', metaColor: '#030c0a', rgb1: '52, 211, 153',  rgb2: '6, 182, 212'   },
    nebula:  { name: 'Crimson Nebula', metaColor: '#090512', rgb1: '244, 114, 182', rgb2: '168, 85, 247'  },
  };

  const STORAGE_THEME = 'flower_ui_theme';
  const STORAGE_CURSOR = 'flower_custom_cursor';

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = () =>
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function safeGet(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }
  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  let currentTheme = safeGet(STORAGE_THEME, 'aurora');
  if (!THEMES[currentTheme]) currentTheme = 'aurora';

  let customCursorEnabled = safeGet(STORAGE_CURSOR, '1') !== '0';
  let cursorRevealed = false;

  // Pointer coordinates
  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.3,
    ringX: window.innerWidth * 0.5,
    ringY: window.innerHeight * 0.3,
    auraX: window.innerWidth * 0.5,
    auraY: window.innerHeight * 0.3,
    active: false,
    state: 'default', // default | button | card | text | control
    magTarget: null,
  };

  // DOM refs
  let dotEl = null;
  let ringEl = null;
  let auraEl = null;
  let gridEl = null;
  let canvasEl = null;
  let ctx = null;
  let rafId = null;

  // Particles + click sparks
  let particles = [];
  const sparks = [];
  let lastCanvasWidth = 0;

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function applyTheme(themeKey, notify) {
    if (!THEMES[themeKey]) themeKey = 'aurora';
    currentTheme = themeKey;
    document.documentElement.setAttribute('data-theme', themeKey);
    safeSet(STORAGE_THEME, themeKey);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEMES[themeKey].metaColor);

    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      const active = btn.getAttribute('data-set-theme') === themeKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (notify && typeof window.showToast === 'function') {
      window.showToast('ธีม: ' + THEMES[themeKey].name + ' ✨', 2000);
    }
  }

  /* ------------------------------------------------------------------------
     Custom Cursor Setup & Morphing
     ------------------------------------------------------------------------ */
  function syncCursorToggleUI() {
    const btn = document.getElementById('toggleCursorBtn');
    if (!btn) return;
    const fine = isFinePointer();
    btn.classList.toggle('hidden', !fine);
    btn.classList.toggle('is-on', customCursorEnabled && fine);
    btn.setAttribute('aria-pressed', customCursorEnabled ? 'true' : 'false');
    btn.title = customCursorEnabled ? 'เคอร์เซอร์ล้ำสมัย: เปิดอยู่ (คลิกเพื่อสลับ)' : 'เคอร์เซอร์ล้ำสมัย: ปิดอยู่ (คลิกเพื่อเปิด)';
  }

  function applyCursorEnabledState() {
    const shouldBeActive = customCursorEnabled && isFinePointer() && cursorRevealed;
    document.body.classList.toggle('custom-cursor-active', shouldBeActive);
    syncCursorToggleUI();
  }

  function ensureCursorElements() {
    if (!isFinePointer()) return;
    if (document.getElementById('cyber-cursor-dot')) {
      dotEl = document.getElementById('cyber-cursor-dot');
      ringEl = document.getElementById('cyber-cursor-ring');
      auraEl = document.getElementById('cyber-cursor-aura');
      return;
    }

    auraEl = document.createElement('div');
    auraEl.id = 'cyber-cursor-aura';
    auraEl.setAttribute('aria-hidden', 'true');

    ringEl = document.createElement('div');
    ringEl.id = 'cyber-cursor-ring';
    ringEl.setAttribute('aria-hidden', 'true');
    ringEl.innerHTML =
      '<span class="c-bracket c-tl"></span>' +
      '<span class="c-bracket c-tr"></span>' +
      '<span class="c-bracket c-bl"></span>' +
      '<span class="c-bracket c-br"></span>';

    dotEl = document.createElement('div');
    dotEl.id = 'cyber-cursor-dot';
    dotEl.setAttribute('aria-hidden', 'true');

    document.body.appendChild(auraEl);
    document.body.appendChild(ringEl);
    document.body.appendChild(dotEl);
  }

  const CURSOR_CLASSES = [
    'cursor-state-button',
    'cursor-state-card',
    'cursor-state-text',
    'cursor-state-control',
  ];

  function setCursorState(nextState) {
    if (pointer.state === nextState) return;
    pointer.state = nextState;
    CURSOR_CLASSES.forEach((cls) => document.body.classList.remove(cls));
    if (nextState !== 'default') {
      document.body.classList.add('cursor-state-' + nextState);
    }
  }

  function resolveCursorState(target) {
    if (!target || !(target instanceof Element)) return 'default';
    if (target.closest('input[type="text"], input[type="number"], input[type="url"], input[type="password"], input[type="search"], input[type="date"], input[type="time"], input[type="datetime-local"], textarea')) {
      return 'text';
    }
    if (target.closest('select, input[type="checkbox"], input[type="radio"], label, .theme-swatch')) {
      return 'control';
    }
    if (target.closest('button, a, [role="button"], .tab-btn, .bottom-nav-btn, [data-ask-chip], [data-bot-cmd], [data-open-quick]')) {
      return 'button';
    }
    if (target.closest('main .glass-card')) {
      return 'card';
    }
    return 'default';
  }

  /* ------------------------------------------------------------------------
     Magnetic Hover Effect for Key Buttons & Tabs
     ------------------------------------------------------------------------ */
  const MAGNETIC_SELECTOR =
    '.tab-btn, #openSettingsBtn, #refreshBtn, #fabQuickBtn, #askFlowerBtn, [data-ask-chip], .cursor-toggle-btn, [data-bot-cmd]';
  let activeMagneticEl = null;

  function releaseMagnetic() {
    if (activeMagneticEl) {
      activeMagneticEl.style.transform = '';
      activeMagneticEl = null;
    }
    pointer.magTarget = null;
  }

  function updateMagnetic(target, clientX, clientY) {
    if (prefersReducedMotion()) return;
    const el = target && target instanceof Element ? target.closest(MAGNETIC_SELECTOR) : null;
    if (!el || el.disabled) {
      releaseMagnetic();
      return;
    }
    if (activeMagneticEl && activeMagneticEl !== el) {
      activeMagneticEl.style.transform = '';
    }
    activeMagneticEl = el;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const strength = el.id === 'fabQuickBtn' ? 0.24 : 0.14;
    const tx = Math.max(-7, Math.min(7, dx * strength));
    const ty = Math.max(-5, Math.min(5, dy * strength));
    el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    pointer.magTarget = { cx: cx + tx * 0.4, cy: cy + ty * 0.4 };
  }

  /* ------------------------------------------------------------------------
     Mouse-Tracking Spotlight on Glass Cards
     ------------------------------------------------------------------------ */
  function updateCardSpotlight(target, clientX, clientY) {
    if (!target || !(target instanceof Element)) return;
    const card = target.closest('main .glass-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', (clientX - rect.left).toFixed(1) + 'px');
    card.style.setProperty('--my', (clientY - rect.top).toFixed(1) + 'px');
  }

  /* ------------------------------------------------------------------------
     Click Ripple & Micro-Sparks
     ------------------------------------------------------------------------ */
  function spawnClickRipple(x, y) {
    if (prefersReducedMotion()) return;
    const ripple = document.createElement('span');
    ripple.className = 'cyber-click-ripple';
    ripple.style.setProperty('--cx', x + 'px');
    ripple.style.setProperty('--cy', y + 'px');
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);

    // Emit micro-sparks on background particle canvas
    for (let i = 0; i < 7; i++) {
      const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.5;
      const speed = 1.6 + Math.random() * 2.4;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        size: 1.4 + Math.random() * 1.4,
      });
    }
  }

  /* ------------------------------------------------------------------------
     Staggered Card Entrance Animation on Tab Switch
     ------------------------------------------------------------------------ */
  function animateVisibleTabCards() {
    if (prefersReducedMotion()) return;
    const activeSection = document.querySelector('main > section[id^="tab-"]:not(.hidden)');
    if (!activeSection) return;
    const cards = activeSection.querySelectorAll('.glass-card');
    cards.forEach((card, idx) => {
      card.classList.remove('fx-card-enter');
      card.style.setProperty('--stagger', Math.min(idx * 22, 130) + 'ms');
      // Force reflow cleanly so animation replays
      void card.offsetWidth;
      card.classList.add('fx-card-enter');
    });
  }

  /* ------------------------------------------------------------------------
     Ambient Telemetry Particle Field Canvas
     ------------------------------------------------------------------------ */
  function resizeCanvas() {
    if (!canvasEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvasEl.width = Math.floor(w * dpr);
    canvasEl.height = Math.floor(h * dpr);
    canvasEl.style.width = w + 'px';
    canvasEl.style.height = h + 'px';
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedParticles() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    lastCanvasWidth = w;
    const count = w < 768 ? 14 : 38;
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: 1.0 + Math.random() * 1.6,
        alpha: 0.25 + Math.random() * 0.45,
        alt: i % 3 === 0,
      });
    }
  }

  function renderFrame() {
    rafId = requestAnimationFrame(renderFrame);
    if (document.hidden) return;

    // 1. Update smooth custom cursor positions
    if (customCursorEnabled && isFinePointer() && cursorRevealed && dotEl && ringEl && auraEl) {
      const targetRingX = pointer.magTarget ? pointer.magTarget.cx : pointer.x;
      const targetRingY = pointer.magTarget ? pointer.magTarget.cy : pointer.y;

      pointer.ringX += (targetRingX - pointer.ringX) * 0.2;
      pointer.ringY += (targetRingY - pointer.ringY) * 0.2;
      pointer.auraX += (pointer.x - pointer.auraX) * 0.08;
      pointer.auraY += (pointer.y - pointer.auraY) * 0.08;

      const rot = pointer.state === 'control' ? ' rotate(45deg)' : '';
      dotEl.style.transform = `translate3d(${pointer.x.toFixed(1)}px, ${pointer.y.toFixed(1)}px, 0)`;
      ringEl.style.transform = `translate3d(${pointer.ringX.toFixed(1)}px, ${pointer.ringY.toFixed(1)}px, 0)${rot}`;
      auraEl.style.transform = `translate3d(${pointer.auraX.toFixed(1)}px, ${pointer.auraY.toFixed(1)}px, 0)`;
    }

    // 2. Update interactive grid mask coordinates
    if (gridEl && pointer.active) {
      gridEl.style.setProperty('--gx', pointer.auraX.toFixed(0) + 'px');
      gridEl.style.setProperty('--gy', pointer.auraY.toFixed(0) + 'px');
    }

    // 3. Render ambient particles & click sparks
    if (!ctx || prefersReducedMotion()) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    const theme = THEMES[currentTheme] || THEMES.aurora;
    const rgb1 = theme.rgb1;
    const rgb2 = theme.rgb2;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -20) p.x = w + 20;
      else if (p.x > w + 20) p.x = -20;
      if (p.y < -20) p.y = h + 20;
      else if (p.y > h + 20) p.y = -20;

      // Subtle pointer attraction/connection
      if (pointer.active) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 175 && dist > 1) {
          const lineAlpha = (1 - dist / 175) * 0.24;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${rgb1}, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      // Inter-particle constellation hairlines
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 125) {
          const a = (1 - dist / 125) * 0.10;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${rgb2}, ${a.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // Draw particle node
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.alt ? rgb2 : rgb1}, ${p.alpha})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw click burst micro-sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.94;
      s.vy *= 0.94;
      s.life -= 0.036;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.fillStyle = `rgba(${rgb1}, ${(s.life * 0.85).toFixed(3)})`;
      ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* ------------------------------------------------------------------------
     Init & Event Wiring
     ------------------------------------------------------------------------ */
  function initFxEngine() {
    applyTheme(currentTheme, false);

    gridEl = document.querySelector('#fx-bg-layer .fx-grid');
    canvasEl = document.getElementById('fx-particles');
    if (canvasEl && canvasEl.getContext) {
      ctx = canvasEl.getContext('2d');
      resizeCanvas();
      seedParticles();
    }

    ensureCursorElements();
    syncCursorToggleUI();

    // Theme swatch buttons
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.getAttribute('data-set-theme'), true);
      });
    });

    // Custom cursor toggle button
    const cursorToggleBtn = document.getElementById('toggleCursorBtn');
    if (cursorToggleBtn) {
      cursorToggleBtn.addEventListener('click', () => {
        customCursorEnabled = !customCursorEnabled;
        safeSet(STORAGE_CURSOR, customCursorEnabled ? '1' : '0');
        applyCursorEnabledState();
        if (typeof window.showToast === 'function') {
          window.showToast(customCursorEnabled ? 'เปิดเคอร์เซอร์ล้ำสมัยแล้ว 🎯' : 'กลับไปใช้เคอร์เซอร์ปกติ', 1800);
        }
      });
    }

    // Pointer tracking
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (!cursorRevealed) {
        cursorRevealed = true;
        pointer.ringX = e.clientX;
        pointer.ringY = e.clientY;
        pointer.auraX = e.clientX;
        pointer.auraY = e.clientY;
        applyCursorEnabledState();
      }

      document.body.classList.remove('cursor-hidden');
      setCursorState(resolveCursorState(e.target));
      updateMagnetic(e.target, e.clientX, e.clientY);
      updateCardSpotlight(e.target, e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      document.body.classList.add('cursor-pressed');
      if (customCursorEnabled && isFinePointer()) {
        spawnClickRipple(e.clientX, e.clientY);
      }
    }, { passive: true });

    window.addEventListener('pointerup', () => {
      document.body.classList.remove('cursor-pressed');
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      document.body.classList.add('cursor-hidden');
      releaseMagnetic();
    });

    document.addEventListener('mouseenter', () => {
      document.body.classList.remove('cursor-hidden');
    });

    window.addEventListener('blur', () => {
      document.body.classList.add('cursor-hidden');
      document.body.classList.remove('cursor-pressed');
      releaseMagnetic();
    });

    // Resize handler (debounced; ignore iOS Safari toolbar height-only resizes so particles never jump on scroll)
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const widthChanged = Math.abs(window.innerWidth - lastCanvasWidth) > 20;
        resizeCanvas();
        if (widthChanged) seedParticles();
        if (isFinePointer()) ensureCursorElements();
        applyCursorEnabledState();
      }, 180);
    }, { passive: true });

    // Trigger staggered entrance animation when user switches tabs
    document.querySelectorAll('.tab-btn, .bottom-nav-btn, #ovGoFinanceBtn').forEach((btn) => {
      btn.addEventListener('click', () => {
        requestAnimationFrame(animateVisibleTabCards);
      });
    });

    // Initial entrance animation + start rAF loop
    requestAnimationFrame(animateVisibleTabCards);
    if (!rafId) renderFrame();
  }

  // Apply saved theme immediately before DOMContentLoaded to avoid flash
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initFxEngine);
  } else {
    initFxEngine();
  }
})();
