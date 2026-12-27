/* Движок презентации: сборка слайдов из DECK, масштаб сцены, навигация и общий переход. */
(() => {
  'use strict';
  const params0 = new URLSearchParams(location.search);
  const D = window.DECK;
  const stage = document.getElementById('stage');
  const counter = document.getElementById('counter');
  const progress = document.getElementById('progress');
  const live = document.getElementById('live');
  const btnPrev = document.getElementById('prev');
  const btnNext = document.getElementById('next');
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE_MOVE = 'cubic-bezier(0.33,0,0.15,1)';
  const EASE_OUT = 'cubic-bezier(0.16,1,0.3,1)';
  const T = { exit: 340, exitStep: 45, wipe: 640, band: 40, bgLag: 110, enterAt: 230, enterStep: 55, enter: 500, push: 16000 };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const pad = n => String(n).padStart(2, '0');

  function themeVars(t) {
    const map = { bgA: '--bgA', bgB: '--bgB', bgC: '--bgC', ink: '--ink', muted: '--muted', accent: '--accent', band: '--band',
      chrome: '--chrome', chromeBg: '--chromeBg', screenBg: '--screenBg', fontTitle: '--fontTitle', fontText: '--fontText',
      titleWeight: '--titleWeight', titleTracking: '--titleTracking', tape1: '--tape1', tapeInk1: '--tapeInk1', tape2: '--tape2', tapeInk2: '--tapeInk2' };
    let css = '';
    for (const k in map) if (t[k] != null) css += `${map[k]}:${t[k]};`;
    if (t.titleSize) css += `--titleSize:${t.titleSize}px;`;
    return css;
  }
  const laptop = m => `<div class="laptop"><div class="lid"><div class="screen">
      <video muted loop playsinline preload="metadata" poster="${m.poster}" aria-label="${esc(m.label || '')}" src="${m.video}"></video>
    </div></div><div class="base"></div></div>`;
  const phone = m => `<div class="phone"><div class="screen">
      <video muted loop playsinline preload="metadata" poster="${m.poster}" aria-label="${esc(m.label || '')}" src="${m.video}"></video>
    </div></div>`;
  const wall = cols => `<div class="wall" aria-hidden="true">${cols.map(c => {
      const tiles = c.map(g => `<div class="tile"><img src="../assets/glimpse/${g}.jpg" alt="" decoding="async"></div>`).join('');
      return `<div class="col"><div class="track">${tiles}${tiles}</div></div>`; }).join('')}</div><div class="veil"></div>`;

  const builders = {
    merch(s) {
      // Постер мерча: разметка повторяет утверждённый moodboard-v5.html.
      const items = s.items.map(it => `<img class="item item-${it.key}" src="${it.src}" alt="${esc(it.alt)}" tabindex="0" role="button" aria-pressed="false" draggable="false" style="--rot:${it.rot}deg">`).join('');
      return { bg: '', body: `
      <div class="poster">
        <div class="top-meta el" style="--i:0">
          <img src="${s.logo.src}" alt="${esc(s.logo.alt)}">
          <div class="top-meta-text"><div class="top-meta-brand">${esc(s.logo.brand)}</div></div>
        </div>
        <div class="hero-print">
          <div class="tick-top el" style="--i:0"></div>
          <div class="giant-word el" style="--i:0">${s.title}</div>
          <canvas class="hero-wave el" style="--i:0" aria-hidden="true"></canvas>
          <div class="bracket-bl el" style="--i:1"></div>
        </div>
        <div class="badge-spec el" style="--i:2">
          <div class="badge-main">
            <div class="badge-top">
              <div class="badge-title">${s.heading}</div>
              <div class="badge-slogan">${esc(s.slogan)}</div>
            </div>
            <div class="badge-list">
              ${s.rows.map(([k, v]) => `<div class="badge-item"><div class="badge-k">${k}</div><div class="badge-v">${v}</div></div>`).join('')}
            </div>
          </div>
          <div class="badge-barcode"></div>
        </div>
        <div class="merch-layer el" style="--i:1">${items}</div>
      </div>` };
    },
    cover(s) {
      return { bg: wall(s.columns), body: `
        <h1 class="name"><span class="el" style="--i:0">${esc(s.name[0])}</span><span class="el" style="--i:1">${esc(s.name[1])}</span></h1>
        <p class="sub el" style="--i:2">${esc(s.sub)}</p>
        <div class="foot el" style="--i:3">${s.link ? `<a href="${s.link.href}" target="_blank" rel="noopener">${esc(s.link.text)}</a>` : ''}<button type="button" class="fs-cta" data-fs><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg><span>На весь экран</span></button><span class="ios-hint">Полный экран: «Поделиться» → «На экран „Домой“»</span></div>
        <p class="hint el" style="--i:3">${esc(s.hint)}</p>
        ${D.sections ? `<nav class="cover-sections el" style="--i:3" aria-label="Разделы портфолио">${D.sections.map(sec => {
          const ids = (sec.groups ? sec.groups.flatMap(g => g.slides) : sec.slides).filter(id => D.slides.some(x => x.id === id));
          return ids.length ? `<button type="button" class="cover-sec" data-goto="${ids[0]}"><span>${esc(sec.title)}</span><small>${ids.length}</small><svg class="cover-sec-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>` : '';
        }).join('')}</nav>` : ''}` };
    },
    case(s) {
      const d = s.device || {};
      const logo = `<img src="${s.logo.src}" alt="${esc(s.logo.alt)}" style="height:${s.logo.height}px">${s.logo.text ? `<span>${esc(s.logo.text)}</span>` : ''}`;
      const tape = s.decor === 'tape' ? (() => {
        const words = s.tape.map(w => `<b>${esc(w)}</b><i></i>`).join('');
        return `${s.tapeRows === 1 ? '' : `<div class="tape t2" aria-hidden="true"><div class="run">${words.repeat(6)}</div></div>`}<div class="tape t1" aria-hidden="true"><div class="run">${words.repeat(6)}</div></div>`; })() : '';
      return { bg: `<div class="glow"></div>${tape}`, body: `
        <div class="copy">
          <div class="brand el" style="--i:0">${logo}</div>
          <h2 class="title el" style="--i:1">${s.title.map(t => `<span>${esc(t)}</span>`).join('')}</h2>
          <p class="what el" style="--i:2">${esc(s.what)}</p>
          <dl class="story el" style="--i:3">${s.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          ${s.who ? `<p class="who el" style="--i:4">${esc(s.who)}</p>` : ''}
          <a class="url el" style="--i:4" href="https://${s.url}" target="_blank" rel="noopener">${esc(s.url)}</a>
        </div>
        <div class="device el ${d.phone ? 'has-phone' : ''}" style="--i:2"><div class="cam"><div class="tilt">
          ${d.laptop ? laptop(d.laptop) : ''}${d.phone ? phone(d.phone) : ''}
        </div></div></div>` };
    },
    contacts(s) {
      const rows = s.rows.map(r => `<li><span class="k">${esc(r.label)}</span>${r.href
        ? `<a class="v" href="${r.href}"${/^https?:/.test(r.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(r.value)}</a>`
        : `<span class="v${r.placeholder ? ' ph' : ''}">${esc(r.value)}</span>`}</li>`).join('');
      return { bg: wall(s.columns), body: `
        <h2 class="title el" style="--i:0">${esc(s.title)}</h2>
        <p class="who el" style="--i:1">${esc(s.name)}</p>
        <ul class="rows el" style="--i:2">${rows}</ul>` };
    }
  };

  const S = D.slides.map((s, idx) => {
    const sec = el('section', `slide ${s.type}`);
    sec.id = 's-' + s.id;
    sec.setAttribute('aria-roledescription', 'слайд');
    sec.setAttribute('aria-label', s.label ? `${idx + 1} из ${D.slides.length}. ${s.label}` : `${idx + 1} из ${D.slides.length}`);
    sec.setAttribute('aria-hidden', 'true');
    sec.style.cssText = themeVars(s.theme);
    if (s.theme.frame) sec.dataset.frame = s.theme.frame;
    if (s.decor) sec.dataset.decor = s.decor;
    const b = builders[s.type](s);
    sec.innerHTML = `<div class="band"></div><div class="bg">${b.bg}</div>${b.body}`;
    stage.appendChild(sec);
    return { data: s, node: sec, band: sec.querySelector('.band'), bg: sec.querySelector('.bg'),
      els: [...sec.querySelectorAll('.el')], videos: [...sec.querySelectorAll('video')], cam: sec.querySelector('.cam'), push: null };
  });
  const N = S.length;

  /* ----- масштаб сцены ----- */
  function fit() {
    const vpEl = document.getElementById('viewport');
    const w = vpEl.clientWidth || innerWidth, h = vpEl.clientHeight || innerHeight;
    const s = Math.min(w / 1920, h / 1080);
    stage.style.setProperty('--s', s);
  }
  addEventListener('resize', fit); fit();

  /* ----- видео ----- */
  function play(sl) { sl.videos.forEach(v => { const p = v.play(); if (p) p.catch(() => {}); }); }
  function pause(sl) { sl.videos.forEach(v => v.pause()); }
  document.addEventListener('visibilitychange', () => { if (cur >= 0) (document.hidden ? pause : play)(S[cur]); });

  /* ----- переход ----- */
  let cur = -1, job = null;
  const idx = n => +n.style.getPropertyValue('--i') || 0;
  const wipe = (dir, x) => dir > 0
    ? `polygon(${x}% 0%, 160% 0%, 160% 100%, ${x - 28}% 100%)`
    : `polygon(-60% 0%, ${x}% 0%, ${x + 28}% 100%, -60% 100%)`;

  function startPush(sl) {
    if (!sl.cam || RM.matches) return;
    sl.push = sl.cam.animate([{ transform: 'scale(1) translate3d(0,0,0)' }, { transform: 'scale(1.07) translate3d(-18px,-10px,0)' }],
      { duration: T.push, easing: EASE_MOVE, fill: 'forwards' });
  }
  function stopPush(sl) { if (sl.push) { sl.push.cancel(); sl.push = null; } }

  function finishJob() { if (!job) return; const j = job; job = null; j.anims.forEach(a => { try { a.finish(); } catch (e) {} }); j.done(); }

  function go(to, opts = {}) {
    to = Math.max(0, Math.min(N - 1, to));
    if (to === cur && !opts.force) return;
    finishJob();
    const from = cur >= 0 ? S[cur] : null, next = S[to];
    const dir = opts.dir || (to > cur ? 1 : -1);
    const anims = [];
    next.node.classList.add('is-entering');
    next.node.setAttribute('aria-hidden', 'false');
    if (from) { from.node.classList.remove('is-active'); from.node.classList.add('is-leaving'); from.node.setAttribute('aria-hidden', 'true'); }
    play(next); startPush(next);
    document.body.style.setProperty('--letterbox', next.data.theme.bgC);
    document.documentElement.style.setProperty('--chrome', next.data.theme.chrome);
    const ch = document.getElementById('chrome');
    ch.style.setProperty('--chrome', next.data.theme.chrome); ch.style.setProperty('--chromeBg', next.data.theme.chromeBg);
    progress.style.setProperty('--chrome', next.data.theme.chrome);

    if (RM.matches || opts.instant) {
      if (!opts.instant) anims.push(next.node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'linear', fill: 'backwards' }));
    } else {
      if (from) from.els.forEach(n => anims.push(n.animate(
        [{ transform: 'translate3d(0,0,0)', opacity: 1 }, { transform: `translate3d(${-dir * 90}px,0,0)`, opacity: 0 }],
        { duration: T.exit, delay: idx(n) * T.exitStep, easing: EASE_MOVE, fill: 'forwards' })));
      const kf = dir > 0 ? [wipe(1, 128), wipe(1, 0)] : [wipe(-1, -28), wipe(-1, 100)];
      anims.push(next.band.animate([{ clipPath: kf[0] }, { clipPath: kf[1] }], { duration: T.wipe, delay: T.band, easing: EASE_MOVE, fill: 'both' }));
      anims.push(next.bg.animate([{ clipPath: kf[0] }, { clipPath: kf[1] }], { duration: T.wipe, delay: T.bgLag, easing: EASE_MOVE, fill: 'both' }));
      next.els.forEach(n => anims.push(n.animate(
        [{ transform: `translate3d(${dir * 110}px,0,0)`, opacity: 0 }, { transform: 'translate3d(0,0,0)', opacity: 1 }],
        { duration: T.enter, delay: T.enterAt + idx(n) * T.enterStep, easing: EASE_OUT, fill: 'backwards' })));
    }
    cur = to;
    const done = () => {
      if (from) { from.node.classList.remove('is-leaving'); pause(from); stopPush(from); }
      next.node.classList.remove('is-entering'); next.node.classList.add('is-active');
      anims.forEach(a => a.cancel());
      document.dispatchEvent(new CustomEvent('deck:settled', { detail: { index: cur } }));
    };
    const j = { anims, done };
    job = j;
    Promise.all(anims.map(a => a.finished)).then(() => { if (job === j) { job = null; done(); } }, () => {});
    if (!anims.length) finishJob();

    counter.innerHTML = `<b>${pad(to + 1)}</b> / ${pad(N)}`;
    progress.style.width = `${((to + 1) / N) * 100}%`;
    btnPrev.disabled = to === 0; btnNext.disabled = to === N - 1;
    live.textContent = `Слайд ${to + 1} из ${N}`;
    if (!opts.fromHash) history.replaceState(null, '', '#' + (to + 1));
  }
  const next = () => go(cur + 1), prev = () => go(cur - 1);


  /* ----- полный экран ----- */
  const FS = (() => {
    const root = document.documentElement;
    const forceIOS = params0.get('fs') === 'ios';
    const supported = !forceIOS && !!(root.requestFullscreen || root.webkitRequestFullscreen) &&
      (document.fullscreenEnabled !== false && document.webkitFullscreenEnabled !== false);
    const isIOS = forceIOS || /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const standalone = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;
    let tried = false;
    const element = () => document.fullscreenElement || document.webkitFullscreenElement || null;
    const lock = () => { try { const o = screen.orientation; if (o && o.lock) o.lock('landscape').catch(() => {}); } catch (e) {} };
    function enter() {
      if (!supported || element()) return Promise.resolve();
      tried = true;
      let p;
      try { p = root.requestFullscreen ? root.requestFullscreen({ navigationUI: 'hide' }) : root.webkitRequestFullscreen(); } catch (e) { p = null; }
      return Promise.resolve(p).then(lock, () => {});
    }
    function exit() {
      if (!element()) return;
      try { (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen()).catch?.(() => {}); } catch (e) {}
    }
    const sync = () => { root.classList.toggle('is-fs', !!element()); fit(); };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    root.classList.add(supported ? 'fs-ok' : 'fs-no');
    if (!supported && isIOS && !standalone) root.classList.add('fs-ios');
    if (standalone) root.classList.add('is-standalone');
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-fs]'); if (!b) return;
      e.preventDefault(); e.stopPropagation(); tried = true;
      element() ? exit() : enter();
    });
    return {
      supported, enter, exit, toggle: () => (element() ? exit() : enter()),
      /* true, если этот жест потрачен на вход в полный экран */
      firstGesture() { if (tried || !supported || standalone || element()) return false; enter(); return true; }
    };
  })();

  /* ----- управление ----- */
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (tocOpen()) return;
    const k = e.key;
    if (k === 'f' || k === 'F' || k === 'а' || k === 'А') { e.preventDefault(); FS.toggle(); return; }
    if (k !== 'Escape' && k !== 'Tab' && !e.target.closest('a,button,[tabindex]') && FS.firstGesture()) { e.preventDefault(); return; }  // первое нажатие только разворачивает
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { if (k === 'Enter' && e.target.closest('a,button')) return; e.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(N - 1); }
  });
  btnPrev.addEventListener('click', e => { e.stopPropagation(); prev(); });
  btnNext.addEventListener('click', e => { e.stopPropagation(); next(); });

  let p0 = null;
  const vp = document.getElementById('viewport');
  vp.addEventListener('pointerdown', e => { p0 = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  vp.addEventListener('pointerup', e => {
    if (!p0) return;
    if (tocOpen() || e.target.closest('#toc, #toc-btn, .cover-sec')) { p0 = null; return; } const dx = e.clientX - p0.x, dy = e.clientY - p0.y; const start = p0; p0 = null;
    if (e.target.closest('a,button')) return;
    // Интерактивные слайды (мерч) сами решают, что делать с касанием или кликом по предмету.
    const M = window.DECK_MERCH;
    const onItem = !!(M && M.claimsTap && M.claimsTap(e, start));
    if (FS.firstGesture()) { if (onItem && M.onTap) M.onTap(e, start); return; }
    if (onItem) { if (M.onTap) M.onTap(e, start); return; }   // первое касание только разворачивает на весь экран
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) { dx < 0 ? next() : prev(); return; }
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && performance.now() - start.t < 600) { e.clientX < innerWidth * 0.3 ? prev() : next(); }
  });
  addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (n >= 1 && n <= N) go(n - 1, { fromHash: true }); });

  /* ----- содержание ----- */
  const toc = document.getElementById('toc');
  const tocBtn = document.getElementById('toc-btn');
  const slideTitle = sl => {
    const d = sl.data;
    if (d.type === 'cover') return 'Обложка';
    if (d.type === 'contacts') return 'Контакты';
    if (d.toc) return d.toc;
    if (d.title) return Array.isArray(d.title) ? d.title.join(' ') : String(d.title).replace(/<[^>]+>/g, '');
    return d.id;
  };
  const indexOf = id => D.slides.findIndex(x => x.id === id);
  function tocItem(id) {
    const i = indexOf(id);
    if (i < 0) return '';
    return `<li><button type="button" class="toc-item" data-goto="${id}"><span class="toc-num">${pad(i + 1)}</span><span class="toc-name">${esc(slideTitle(S[i]))}</span></button></li>`;
  }
  function buildToc() {
    if (!toc) return;
    let html = `<ul class="toc-list toc-plain">${tocItem('cover')}</ul>`;
    for (const sec of D.sections || []) {
      html += `<section class="toc-sec"><h3>${esc(sec.title)}</h3>`;
      if (sec.groups) {
        for (const g of sec.groups) {
          const ids = g.slides.filter(id => indexOf(id) >= 0);
          if (!ids.length) continue;
          html += `<h4>${esc(g.title)}</h4><ul class="toc-list">${ids.map(tocItem).join('')}</ul>`;
        }
      } else {
        const ids = (sec.slides || []).filter(id => indexOf(id) >= 0);
        if (ids.length) html += `<ul class="toc-list">${ids.map(tocItem).join('')}</ul>`;
      }
      html += '</section>';
    }
    if (indexOf('contacts') >= 0) html += `<ul class="toc-list toc-plain toc-end">${tocItem('contacts')}</ul>`;
    toc.querySelector('.toc-body').innerHTML = html;
  }
  let tocReturn = null;
  function markToc() {
    toc.querySelectorAll('.toc-item').forEach(b => {
      const on = indexOf(b.dataset.goto) === cur;
      b.classList.toggle('is-current', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }
  const tocOpen = () => !!toc && !toc.hidden;
  function openToc() {
    if (!toc) return;
    tocReturn = document.activeElement;
    toc.hidden = false;
    markToc();
    tocBtn.setAttribute('aria-expanded', 'true');
    const c = toc.querySelector('.toc-item.is-current') || toc.querySelector('.toc-item');
    if (c) c.focus({ preventScroll: true });
  }
  function closeToc(restore = true) {
    if (!tocOpen()) return;
    toc.hidden = true;
    tocBtn.setAttribute('aria-expanded', 'false');
    if (restore) (tocReturn && tocReturn.focus ? tocReturn : tocBtn).focus({ preventScroll: true });
  }
  if (toc) {
    buildToc();
    tocBtn.addEventListener('click', e => { e.stopPropagation(); tocOpen() ? closeToc() : openToc(); });
    toc.addEventListener('click', e => {
      const b = e.target.closest('[data-goto]');
      if (b) { closeToc(false); go(indexOf(b.dataset.goto)); return; }
      if (e.target.closest('.toc-close') || !e.target.closest('.toc-panel')) closeToc();
    });
    addEventListener('keydown', e => {
      if (!tocOpen()) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeToc(); return; }
      if (e.key === 'Tab') {
        const f = [...toc.querySelectorAll('button')];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        return;
      }
      if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) {
        if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
          const f = [...toc.querySelectorAll('.toc-item')];
          const i = f.indexOf(document.activeElement);
          const n = e.key === 'ArrowDown' ? Math.min(f.length - 1, i + 1) : Math.max(0, i - 1);
          if (f[n]) f[n].focus();
        }
        e.preventDefault(); e.stopImmediatePropagation();
      }
    }, true);
  }
  stage.addEventListener('click', e => {
    const b = e.target.closest('.cover-sec');
    if (b) { e.stopPropagation(); go(indexOf(b.dataset.goto)); }
  });

  /* ----- старт ----- */
  const params = new URLSearchParams(location.search);
  const startAt = Math.max(0, Math.min(N - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1));
  const ready = Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]);
  ready.then(() => {
    document.documentElement.classList.remove('booting');
    go(startAt, { force: true, dir: 1, instant: params.has('instant') });
    const auto = parseInt(params.get('auto'), 10);
    if (auto > 0) { setInterval(() => { if (cur < N - 1) next(); }, auto); }
  });
  window.__deck = { go, get cur() { return cur; }, N, S };
})();
