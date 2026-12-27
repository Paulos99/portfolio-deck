/* Слайд мерча: предметы приподнимаются при наведении, касании и фокусе; волна под заголовком плавно течёт. */
(() => {
  'use strict';
  const stage = document.getElementById('stage');
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const slides = [...document.querySelectorAll('.slide.merch')];
  if (!slides.length) return;

  /* ---------- маски силуэтов ---------- */
  const masks = {};
  for (const [k, m] of Object.entries(window.MERCH_MASKS || {})) {
    const bin = atob(m.bits);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    masks[k] = { w: m.w, h: m.h, bytes };
  }
  const maskAt = (m, x, y) => {
    if (x < 0 || y < 0 || x >= m.w || y >= m.h) return false;
    const i = y * m.w + x;
    return (m.bytes[i >> 3] >> (7 - (i & 7))) & 1;
  };

  const scale = () => stage.getBoundingClientRect().width / 1920;
  function toStage(cx, cy) {
    const r = stage.getBoundingClientRect();
    const s = r.width / 1920 || 1;
    return { x: (cx - r.left) / s, y: (cy - r.top) / s };
  }

  const groups = slides.map(slide => {
    const layer = slide.querySelector('.merch-layer');
    const items = [...slide.querySelectorAll('.item')].map((node, i) => {
      const key = [...node.classList].find(c => c.startsWith('item-')).slice(5);
      // Исходная геометрия: положение в слое без трансформаций.
      const g = { node, key, i, mask: masks[key],
        x: node.offsetLeft, y: node.offsetTop, w: node.offsetWidth, h: node.offsetHeight,
        rot: parseFloat(node.style.getPropertyValue('--rot')) || 0,
        z: parseInt(getComputedStyle(node).zIndex, 10) || 0,
        hover: false, pinned: false, focused: false, timer: 0 };
      const measure = () => { g.x = node.offsetLeft; g.y = node.offsetTop; g.w = node.offsetWidth; g.h = node.offsetHeight; };
      g.measure = measure;
      if (!node.complete || !node.naturalWidth) node.addEventListener('load', measure);
      return g;
    });
    // Размеры предметов с width/height: auto известны только после загрузки картинки.
    const remeasure = () => items.forEach(g => g.measure());
    addEventListener('load', remeasure);
    if (document.fonts) document.fonts.ready.then(remeasure);
    // Сверху вниз: больший z-index, при равенстве — позже в DOM.
    const topFirst = [...items].sort((a, b) => (b.z - a.z) || (b.i - a.i));
    return { slide, layer, items, topFirst, canvas: slide.querySelector('.hero-wave'), wave: null };
  });

  function hitIn(g, px, py) {
    const dx = px - (g.x + g.w / 2), dy = py - (g.y + g.h / 2);
    const a = -g.rot * Math.PI / 180;
    const lx = dx * Math.cos(a) - dy * Math.sin(a) + g.w / 2;
    const ly = dx * Math.sin(a) + dy * Math.cos(a) + g.h / 2;
    if (lx < 0 || ly < 0 || lx >= g.w || ly >= g.h) return false;
    if (!g.mask) return true;
    const mx = Math.floor(lx / g.w * g.mask.w), my = Math.floor(ly / g.h * g.mask.h);
    if (maskAt(g.mask, mx, my)) return true;
    // мягкий край: допускаем соседний пиксель маски
    return maskAt(g.mask, mx + 1, my) || maskAt(g.mask, mx - 1, my) || maskAt(g.mask, mx, my + 1) || maskAt(g.mask, mx, my - 1);
  }

  function activeGroup() {
    return groups.find(gr => gr.slide.classList.contains('is-active') || gr.slide.classList.contains('is-entering'));
  }

  function itemAt(cx, cy) {
    const gr = activeGroup();
    if (!gr) return null;
    const p = toStage(cx, cy);
    // координаты слоя совпадают со сценой
    for (const g of gr.topFirst) if (hitIn(g, p.x, p.y)) return g;
    return null;
  }

  const lifted = g => g.hover || g.pinned || g.focused;

  function sync(g) {
    const on = lifted(g);
    if (on) {
      clearTimeout(g.timer);
      g.node.classList.remove('is-settling');
      if (!g.node.classList.contains('is-lift')) g.node.classList.add('is-lift');
    } else if (g.node.classList.contains('is-lift')) {
      g.node.classList.remove('is-lift');
      g.node.classList.add('is-settling');
      clearTimeout(g.timer);
      // держим предмет поверх соседей, пока он не опустился
      g.timer = setTimeout(() => g.node.classList.remove('is-settling'), 280);
    }
    g.node.setAttribute('aria-pressed', g.pinned ? 'true' : 'false');
  }

  function setHover(gr, target) {
    gr.items.forEach(g => { const h = g === target; if (g.hover !== h) { g.hover = h; sync(g); } });
  }
  function unpinAll(except) {
    groups.forEach(gr => gr.items.forEach(g => { if (g !== except && g.pinned) { g.pinned = false; sync(g); } }));
  }

  /* ---------- мышь ---------- */
  let lastMouse = null;
  stage.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    lastMouse = { x: e.clientX, y: e.clientY };
    const gr = activeGroup();
    if (!gr) return;
    if (e.target.closest && e.target.closest('#chrome')) { setHover(gr, null); return; }
    setHover(gr, itemAt(e.clientX, e.clientY));
  });
  document.addEventListener('pointerleave', () => { const gr = activeGroup(); if (gr) setHover(gr, null); });
  stage.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') return;
    // клик мышью мимо предметов снимает закрепление от касания
    if (!itemAt(e.clientX, e.clientY)) unpinAll(null);
  });

  /* ---------- касание и клик: движок спрашивает, занят ли тап предметом ---------- */
  window.DECK_MERCH = {
    claimsTap(e, start) {
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      const moved = Math.hypot(dx, dy);
      const gr = activeGroup();
      if (!gr) return false;
      if (e.target.closest && e.target.closest('#chrome')) return false;
      if (moved >= 8) return false;            // свайп листает слайды
      if (performance.now() - start.t >= 600) return false;
      if (itemAt(start.x, start.y)) return true;
      // тап мимо предмета опускает закреплённый, но листание не трогаем только если что-то было закреплено? нет: тап мимо листает как обычно
      return false;
    },
    onTap(e, start) {
      const g = itemAt(start.x, start.y);
      if (!g) return;
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        const was = g.pinned;
        unpinAll(g);
        g.pinned = !was;
        sync(g);
      }
      // мышь: предмет уже поднят наведением, клик просто не листает слайд
    }
  };
  // тап или клик мимо предметов опускает закреплённый
  stage.addEventListener('pointerup', e => {
    const gr = activeGroup();
    if (!gr) return;
    if (!itemAt(e.clientX, e.clientY)) unpinAll(null);
  });

  /* ---------- клавиатура ---------- */
  groups.forEach(gr => gr.items.forEach(g => {
    g.node.addEventListener('focus', () => { g.focused = g.node.matches(':focus-visible'); sync(g); });
    g.node.addEventListener('blur', () => { g.focused = false; sync(g); });
    g.node.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); e.stopPropagation();
        g.pinned = !g.pinned; sync(g);
      }
    });
  }));

  /* ---------- волна ---------- */
  const W = window.WAVE_DOTS;
  function setupWave(gr) {
    const c = gr.canvas;
    if (!c || !W) return;
    const cssW = 940, cssH = cssW * W.h / W.w;
    const dpr = Math.min(3, Math.max(2, (window.devicePixelRatio || 1) * 1.5));
    c.width = Math.round(cssW * dpr);
    c.height = Math.round(cssH * dpr);
    const ctx = c.getContext('2d');
    const k = c.width / W.w;
    const d = W.d, n = d.length / 5;
    const st = { c, ctx, k, d, n, raf: 0, t0: 0, running: false };
    gr.wave = st;
    drawWave(st, null);
  }

  const PERIOD = 6000;   // мс на цикл
  const AMP = 11;        // смещение по вертикали в единицах SVG (около 8,6 px на слайде)

  function drawWave(st, t) {
    const { ctx, k, d, n } = st;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, st.c.width, st.c.height);
    ctx.fillStyle = '#e0332a';
    const ph = t == null ? null : (t / PERIOD) * Math.PI * 2;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const o = i * 5;
      let x = d[o], y = d[o + 1], r = d[o + 2];
      if (ph != null) {
        const u = d[o + 3], v = d[o + 4];
        const a = ph - u * Math.PI * 2 * 1.6 + v * 1.1;
        // края ленты почти неподвижны, середина дышит сильнее
        const env = 0.55 + 0.45 * Math.sin(Math.PI * v);
        y += AMP * env * Math.sin(a);
        x += 2.5 * env * Math.cos(a + v);
        r *= 1 + 0.18 * Math.sin(a + 0.9);
      }
      x *= k; y *= k; r *= k;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  function waveActive(gr) {
    return gr.slide.classList.contains('is-active') || gr.slide.classList.contains('is-entering');
  }
  function startWave(gr) {
    const st = gr.wave;
    if (!st || st.running || RM.matches || document.hidden) return;
    st.running = true;
    const loop = now => {
      if (!st.running) return;
      if (!st.t0) st.t0 = now;
      drawWave(st, now - st.t0);
      st.raf = requestAnimationFrame(loop);
    };
    st.raf = requestAnimationFrame(loop);
  }
  function stopWave(gr) {
    const st = gr.wave;
    if (!st) return;
    st.running = false;
    cancelAnimationFrame(st.raf);
  }
  function syncWaves() {
    // Светлая тень плашки навигации только пока открыт слайд мерча, остальные слайды не меняются.
    stage.classList.toggle('merch-active', groups.some(waveActive));
    groups.forEach(gr => { waveActive(gr) ? startWave(gr) : stopWave(gr); });
  }
  groups.forEach(setupWave);
  const mo = new MutationObserver(syncWaves);
  groups.forEach(gr => mo.observe(gr.slide, { attributes: true, attributeFilter: ['class'] }));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) groups.forEach(stopWave); else syncWaves();
  });
  RM.addEventListener('change', () => {
    groups.forEach(gr => { stopWave(gr); if (gr.wave) drawWave(gr.wave, null); });
    syncWaves();
  });
  syncWaves();

  // Для проверки: какой предмет под точкой.
  window.__merch = { itemAt: (x, y) => { const g = itemAt(x, y); return g ? g.key : null; }, groups };
})();
