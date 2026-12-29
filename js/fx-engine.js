/* ==========================================================================
   Flower Personal Dashboard — Obsidian Luxury FX & 60fps Smart Cursor Engine
   Zero-dependency, auto-pausing rAF (hidden/idle/coarse/reduced-motion),
   rAF-throttled pointermove, zero synchronous layout reflows
   ========================================================================== */
(function () {
  'use strict';

  const THEMES = {
    obsidian: {
      name: 'Obsidian Gold',
      metaColor: '#070A12',
      rgb1: '229, 192, 123',
      rgb2: '212, 163, 115',
      particles: ['#e5c07b', '#f3d5a5', '#94a3b8', '#34d399'],
    },
    aurora: {
      name: 'Cyber Aurora',
      metaColor: '#040814',
      rgb1: '56, 189, 248',
      rgb2: '129, 140, 248',
      particles: ['#38bdf8', '#818cf8', '#2dd4bf', '#7dd3fc'],
    },
    quantum: {
      name: 'Gold Quantum',
      metaColor: '#07060b',
      rgb1: '251, 191, 36',
      rgb2: '249, 115, 22',
      particles: ['#fbbf24', '#f97316', '#fde68a', '#38bdf8'],
    },
    emerald: {
      name: 'Matrix Emerald',
      metaColor: '#030c0a',
      rgb1: '52, 211, 153',
      rgb2: '6, 182, 212',
      particles: ['#34d399', '#06b6d4', '#a3e635', '#a7f3d0'],
    },
    nebula: {
      name: 'Crimson Nebula',
      metaColor: '#090512',
      rgb1: '244, 114, 182',
      rgb2: '168, 85, 247',
      particles: ['#f472b6', '#a855f7', '#38bdf8', '#fbcfe8'],
    },
  };

  const THEME_ORDER = ['obsidian', 'aurora', 'quantum', 'emerald', 'nebula'];
  const STORAGE_THEME = 'flower_ui_theme';
  const STORAGE_CURSOR = 'flower_custom_cursor';
  const IDLE_PAUSE_MS = 3000;

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const isFinePointer = () =>
    Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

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

  let currentTheme = safeGet(STORAGE_THEME, 'obsidian');
  if (!THEMES[currentTheme]) currentTheme = 'obsidian';

  let customCursorEnabled = safeGet(STORAGE_CURSOR, '1') !== '0';
  let cursorRevealed = false;

  // Pointer coordinates & idle tracking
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
    lastActivityTs: performance.now(),
  };

  // Coalesced pointermove payload (1 rAF tick throttle)
  let pendingMove = null;
  let moveRafId = null;

  // DOM refs
  let dotEl = null;
  let ringEl = null;
  let auraEl = null;
  let gridEl = null;
  let canvasEl = null;
  let ctx = null;
  let rafId = null;
  let lastGx = null;
  let lastGy = null;

  // Particles + click sparks
  let particles = [];
  const sparks = [];
  let lastCanvasWidth = 0;

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function applyTheme(themeKey, notify) {
    if (!THEMES[themeKey]) themeKey = 'obsidian';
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

    // Repaint one static frame on touch/reduced-motion or wake desktop loop briefly
    if (ctx) {
      if (!isFinePointer() || prefersReducedMotion()) {
        drawParticlesStaticFrame();
      } else {
        wakeLoop();
      }
    }

    try {
      window.dispatchEvent(new CustomEvent('flower:themechange', { detail: { theme: themeKey } }));
    } catch (e) {}

    if (notify && typeof window.showToast === 'function') {
      window.showToast('ธีม: ' + THEMES[themeKey].name + ' ✨', { type: 'info', duration: 2000 });
    }
  }

  function cycleTheme(notify) {
    const idx = THEME_ORDER.indexOf(currentTheme);
    const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    applyTheme(next, notify);
    return next;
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
    if (target.closest('button, a, [role="button"], .tab-btn, .bottom-nav-btn, [data-ask-chip], [data-bot-cmd], [data-open-quick], [data-jump-tab], .cmd-item')) {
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
    '.tab-btn, #openSettingsBtn, #refreshBtn, #fabQuickBtn, #askFlowerBtn, [data-ask-chip], .cursor-toggle-btn, [data-bot-cmd], #openCmdPaletteBtn, #openFlowerDrawerBtn, #stealthToggleBtn';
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
    const strength = el.id === 'fabQuickBtn' ? 0.22 : 0.13;
    const tx = Math.max(-6, Math.min(6, dx * strength));
    const ty = Math.max(-4.5, Math.min(4.5, dy * strength));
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
    setTimeout(() => ripple.remove(), 560);

    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.5;
      const speed = 1.6 + Math.random() * 2.2;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        size: 1.3 + Math.random() * 1.3,
      });
    }
    wakeLoop();
  }

  /* ------------------------------------------------------------------------
     Staggered Card Entrance Animation (Zero Synchronous Reflow!)
     ------------------------------------------------------------------------ */
  let cardAnimRaf1 = null;
  let cardAnimRaf2 = null;

  function animateVisibleTabCards() {
    if (prefersReducedMotion()) return;
    const activeSection = document.querySelector('main > section[id^="tab-"]:not(.hidden)');
    if (!activeSection) return;
    const cards = Array.from(activeSection.querySelectorAll('.glass-card'));
    if (!cards.length) return;

    if (cardAnimRaf1) cancelAnimationFrame(cardAnimRaf1);
    if (cardAnimRaf2) cancelAnimationFrame(cardAnimRaf2);

    // Batch 1: write classes & stagger delays without reading layout
    for (let i = 0; i < cards.length; i++) {
      cards[i].classList.remove('fx-card-enter');
      cards[i].style.setProperty('--stagger', Math.min(i * 22, 130) + 'ms');
    }

    // Batch 2: add class on next paint frame (eliminates void card.offsetWidth reflow)
    cardAnimRaf1 = requestAnimationFrame(() => {
      cardAnimRaf2 = requestAnimationFrame(() => {
        for (let i = 0; i < cards.length; i++) {
          cards[i].classList.add('fx-card-enter');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Ambient Telemetry Particle Field Canvas (Auto-Pausing 60fps Engine)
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
    // Static gentle constellation on touch/mobile, crisp ambient field on desktop
    const count = !isFinePointer() ? 16 : (w < 1024 ? 24 : 34);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 0.95 + Math.random() * 1.45,
        alpha: 0.22 + Math.random() * 0.42,
        colorIdx: i % 4,
      });
    }
  }

  function drawParticlesStaticFrame() {
    if (!ctx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    const theme = THEMES[currentTheme] || THEMES.obsidian;
    const palette = theme.particles;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      ctx.save();
      ctx.globalAlpha = p.alpha * 0.72;
      ctx.fillStyle = palette[p.colorIdx % palette.length];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function shouldAnimateContinuously() {
    return !document.hidden && isFinePointer() && !prefersReducedMotion();
  }

  function wakeLoop() {
    pointer.lastActivityTs = performance.now();
    if (!shouldAnimateContinuously()) return;
    if (rafId === null) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function renderFrame(now) {
    rafId = null;
    if (!shouldAnimateContinuously()) return;

    const ts = typeof now === 'number' ? now : performance.now();

    // 1. Update smooth custom cursor positions
    let cursorStillMoving = false;
    if (customCursorEnabled && cursorRevealed && dotEl && ringEl && auraEl) {
      const targetRingX = pointer.magTarget ? pointer.magTarget.cx : pointer.x;
      const targetRingY = pointer.magTarget ? pointer.magTarget.cy : pointer.y;

      const dRingX = targetRingX - pointer.ringX;
      const dRingY = targetRingY - pointer.ringY;
      const dAuraX = pointer.x - pointer.auraX;
      const dAuraY = pointer.y - pointer.auraY;

      pointer.ringX += dRingX * 0.22;
      pointer.ringY += dRingY * 0.22;
      pointer.auraX += dAuraX * 0.09;
      pointer.auraY += dAuraY * 0.09;

      if (Math.abs(dRingX) > 0.35 || Math.abs(dRingY) > 0.35 || Math.abs(dAuraX) > 0.5 || Math.abs(dAuraY) > 0.5) {
        cursorStillMoving = true;
      }

      const rot = pointer.state === 'control' ? ' rotate(45deg)' : '';
      dotEl.style.transform = `translate3d(${pointer.x.toFixed(1)}px, ${pointer.y.toFixed(1)}px, 0)`;
      ringEl.style.transform = `translate3d(${pointer.ringX.toFixed(1)}px, ${pointer.ringY.toFixed(1)}px, 0)${rot}`;
      auraEl.style.transform = `translate3d(${pointer.auraX.toFixed(1)}px, ${pointer.auraY.toFixed(1)}px, 0)`;
    }

    // 2. Update interactive grid mask ONLY when rounded pointer coordinates actually changed
    if (gridEl && pointer.active) {
      const gx = Math.round(pointer.auraX);
      const gy = Math.round(pointer.auraY);
      if (gx !== lastGx) {
        lastGx = gx;
        gridEl.style.setProperty('--gx', gx + 'px');
      }
      if (gy !== lastGy) {
        lastGy = gy;
        gridEl.style.setProperty('--gy', gy + 'px');
      }
    }

    // 3. Render ambient particles & click sparks
    if (ctx) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const theme = THEMES[currentTheme] || THEMES.obsidian;
      const rgb1 = theme.rgb1;
      const rgb2 = theme.rgb2;
      const palette = theme.particles;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = w + 20;
        else if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        else if (p.y > h + 20) p.y = -20;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            const lineAlpha = (1 - dist / 170) * 0.22;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${rgb1}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            const a = (1 - dist / 120) * 0.085;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${rgb2}, ${a.toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = palette[p.colorIdx % palette.length];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= 0.038;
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

    // Auto-pause when pointer has been idle >3s and cursor + sparks have settled
    const idleElapsed = ts - pointer.lastActivityTs;
    if (idleElapsed > IDLE_PAUSE_MS && !cursorStillMoving && sparks.length === 0) {
      return;
    }

    rafId = requestAnimationFrame(renderFrame);
  }

  function flushPendingPointerMove() {
    moveRafId = null;
    if (!pendingMove) return;
    const { target, clientX, clientY } = pendingMove;
    pendingMove = null;
    setCursorState(resolveCursorState(target));
    updateMagnetic(target, clientX, clientY);
    updateCardSpotlight(target, clientX, clientY);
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
      drawParticlesStaticFrame();
    }

    ensureCursorElements();
    syncCursorToggleUI();

    // Theme swatch buttons (header dock + settings modal)
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.getAttribute('data-set-theme'), true);
      });
    });

    // Mobile quick theme cycle button
    const mobileThemeBtn = document.getElementById('mobileThemeCycleBtn');
    if (mobileThemeBtn) {
      mobileThemeBtn.addEventListener('click', () => {
        cycleTheme(true);
      });
    }

    // Custom cursor toggle button
    const cursorToggleBtn = document.getElementById('toggleCursorBtn');
    if (cursorToggleBtn) {
      cursorToggleBtn.addEventListener('click', () => {
        customCursorEnabled = !customCursorEnabled;
        safeSet(STORAGE_CURSOR, customCursorEnabled ? '1' : '0');
        applyCursorEnabledState();
        if (typeof window.showToast === 'function') {
          window.showToast(customCursorEnabled ? 'เปิดเคอร์เซอร์ล้ำสมัยแล้ว 🎯' : 'กลับไปใช้เคอร์เซอร์ปกติ', { type: 'info', duration: 1800 });
        }
      });
    }

    // Single-rAF-throttled desktop pointer tracking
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
      pendingMove = { target: e.target, clientX: e.clientX, clientY: e.clientY };
      if (moveRafId === null) {
        moveRafId = requestAnimationFrame(flushPendingPointerMove);
      }
      wakeLoop();
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      document.body.classList.add('cursor-pressed');
      if (customCursorEnabled && isFinePointer()) {
        spawnClickRipple(e.clientX, e.clientY);
      } else {
        wakeLoop();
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
      wakeLoop();
    });

    window.addEventListener('blur', () => {
      document.body.classList.add('cursor-hidden');
      document.body.classList.remove('cursor-pressed');
      releaseMagnetic();
    });

    // Pause cleanly when tab is hidden; resume when visible
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
      } else if (shouldAnimateContinuously()) {
        wakeLoop();
      }
    });

    // Resize handler (ignore mobile toolbar height-only resizes)
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const widthChanged = Math.abs(window.innerWidth - lastCanvasWidth) > 20;
        resizeCanvas();
        if (widthChanged) seedParticles();
        if (!isFinePointer() || prefersReducedMotion()) {
          stopLoop();
          drawParticlesStaticFrame();
        } else {
          ensureCursorElements();
          applyCursorEnabledState();
          wakeLoop();
        }
      }, 180);
    }, { passive: true });

    // Trigger staggered entrance animation cleanly on all tab switchers + [data-jump-tab]
    document.querySelectorAll('.tab-btn, .bottom-nav-btn, [data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        requestAnimationFrame(animateVisibleTabCards);
      });
    });

    // Initial entrance animation + wake desktop loop once (auto-pauses after 3s idle)
    requestAnimationFrame(animateVisibleTabCards);
    if (shouldAnimateContinuously()) {
      wakeLoop();
    }
  }

  // Expose API for app.js & Command Palette
  window.FlowerFX = {
    applyTheme,
    cycleTheme,
    getTheme: () => currentTheme,
    themes: THEMES,
    themeOrder: THEME_ORDER,
    animateVisibleTabCards,
  };

  // Apply saved theme immediately to avoid flash
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initFxEngine);
  } else {
    initFxEngine();
  }
})();
