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
      const tiles = c.map(g => `<div class="tile"><img src="assets/glimpse/${g}.jpg" alt="" decoding="async"></div>`).join('');
      return `<div class="col"><div class="track">${tiles}${tiles}</div></div>`; }).join('')}</div><div class="veil"></div>`;

  function renderBrand(s) {
    const main = `${s.logo.src ? `<img src="${s.logo.src}" alt="${esc(s.logo.alt || '')}" style="height:${s.logo.height}px">` : ''}${s.logo.text ? `<span>${esc(s.logo.text)}</span>` : ''}`;
    if (!s.partnerLogo) return main;
    const p = s.partnerLogo;
    const partner = `${p.src ? `<img src="${p.src}" alt="${esc(p.alt || '')}" style="height:${p.height}px">` : ''}${p.text ? `<span>${esc(p.text)}</span>` : ''}`;
    return `${main}<i class="brand-sep" aria-hidden="true"></i>${partner}`;
  }

  function renderPhotoSlot(slot, extraCls, emptySub) {
    const label = (slot && (slot.caption || slot.label)) || emptySub || '';
    if (slot && slot.src) {
      return `<figure class="photo-slot is-filled ${extraCls || ''}"><img src="${slot.src}" alt="${esc(slot.alt || label)}" decoding="async">${label ? `<figcaption>${esc(label)}</figcaption>` : ''}</figure>`;
    }
    return `<div class="photo-slot is-empty ${extraCls || ''}" role="img" aria-label="${esc((slot && slot.alt) || 'Фото скоро появится')}">
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="10" width="36" height="28" rx="4"/><circle cx="18" cy="21" r="3.5"/><path d="M9 34l10-9 7 6 5-4 8 7"/></svg>
      <span class="slot-title">Фото скоро появится</span>
      ${label ? `<span class="slot-sub">${esc(label)}</span>` : ''}
    </div>`;
  }

  function renderCopy(s) {
    return `<div class="copy">
      <div class="brand el" style="--i:0">${renderBrand(s)}</div>
      <h2 class="title el" style="--i:1">${s.title.map(t => `<span>${esc(t)}</span>`).join('')}${s.titleSub ? `<span class="title-sub">${esc(s.titleSub)}</span>` : ''}</h2>
      <p class="what el" style="--i:2">${esc(s.what)}</p>
      ${s.rows && s.rows.length ? `<dl class="story el" style="--i:3">${s.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      ${s.who ? `<p class="who el" style="--i:4">${esc(s.who)}</p>` : ''}
      ${s.url ? `<a class="url el" style="--i:4" href="https://${s.url}" target="_blank" rel="noopener">${esc(s.url)}</a>` : ''}
    </div>`;
  }

  /* Слайд приложения для демо-стенда: планшет с экранами + квадратный слот под живое фото стенда. */
  function tabletCase(s) {
    const scr = s.tablet.screens;
    const imgs = scr.map((m, i) => `<img class="tb-shot${i === 0 ? ' is-on' : ''}" src="${m.src}" alt="${esc(m.alt || m.label)}" decoding="async"${i ? ' loading="lazy"' : ''}>`).join('');
    const picks = scr.length > 1 ? `<div class="tb-pick el" style="--i:3" role="tablist" aria-label="Экраны приложения">${scr.map((m, i) =>
      `<button type="button" class="tb-dot${i === 0 ? ' is-on' : ''}" role="tab" aria-selected="${i === 0}" data-i="${i}"><span>${esc(m.label)}</span></button>`).join('')}</div>` : '';
    const hasPhoto = Boolean(s.photo);
    return { bg: `<div class="glow"></div>`, body: `
        ${renderCopy(s)}
        <div class="stand-visual${hasPhoto ? ' has-photo' : ''}">
          <div class="stand-stage">
            <div class="tablet el" style="--i:2"><div class="tablet-screen">${imgs}</div></div>
            ${hasPhoto ? `<div class="stand-photo el" style="--i:3">${renderPhotoSlot(s.photo, 'slot-square', 'Внешний вид стенда')}</div>` : ''}
            ${s.meters ? s.meters.map(m => `<img class="lab-meter lab-meter-${m.side} el" style="--i:3" src="${m.src}" alt="${esc(m.alt)}" decoding="async">`).join('') : ''}
          </div>
          ${picks}
        </div>` };
  }

  /* Выставки и конференции: коллаж живых фото + сетка логотипов 3×2. */
  function exhibitionsCase(s) {
    const ex = s.exhibitions;
    const tiles = ex.logos.map(l => {
      const cls = `ex-tile${l.label ? ' has-label' : ''}${l.big ? ' is-big' : ''}`;
      const inner = `<img src="${l.src}" alt="${esc(l.alt)}" decoding="async">${l.label ? `<span>${esc(l.label)}</span>` : ''}`;
      return l.href
        ? `<a class="${cls}" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.label || l.alt)}: официальный сайт">${inner}</a>`
        : `<div class="${cls}">${inner}</div>`;
    }).join('');
    return { bg: `<div class="glow"></div>`, body: `
        ${renderCopy(s)}
        <div class="ex-visual">
          <div class="ex-photo el" style="--i:2">${s.photos ? `<div class="ex-gallery">${s.photos.map((p, i) => `<button type="button" class="ex-shot ${p.cls || ''}" data-ex-i="${i}" aria-label="Открыть фото: ${esc(p.alt || '')}"><img src="${p.src}" alt="${esc(p.alt || '')}" decoding="async"${p.full ? ` data-full="${p.full}"` : ''}${p.pos ? ` style="object-position:${p.pos}"` : ''}></button>`).join('')}</div>` : renderPhotoSlot(s.photo, 'slot-wide', 'Живое фото с выставок')}</div>
          <div class="ex-logos-head el" style="--i:3">Выставки в России и Узбекистане</div>
          <div class="ex-logos el" style="--i:3">${tiles}</div>
        </div>` };
  }

  /* Браузерная рамка с переключаемыми экранами (например, ЦИА). */
  function browserCase(s) {
    const scr = s.browser.screens;
    const imgs = scr.map((m, i) => `<img class="tb-shot${i === 0 ? ' is-on' : ''}" src="${m.src}" alt="${esc(m.alt || m.label)}" decoding="async"${i ? ' loading="lazy"' : ''}>`).join('');
    const picks = scr.length > 1 ? `<div class="tb-pick el" style="--i:3" role="tablist" aria-label="Экраны сайта">${scr.map((m, i) =>
      `<button type="button" class="tb-dot${i === 0 ? ' is-on' : ''}" role="tab" aria-selected="${i === 0}" data-i="${i}"><span>${esc(m.label)}</span></button>`).join('')}</div>` : '';
    return { bg: `<div class="glow"></div>`, body: `
        ${renderCopy(s)}
        <div class="browser-visual">
          <div class="browser-frame el" style="--i:2">
            <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(s.browser.address || '')}</span></div>
            <div class="browser-screen">${imgs}</div>
          </div>
          ${picks}
        </div>` };
  }

  /* Чат-бот StP: визуализация стартовых экранов VK и Telegram в бело-чёрно-красной гамме. */
  const cbButtons = ['Рассчитать материал', 'Посмотреть каталог', 'Узнать, где купить / установить', 'Изучить полезные материалы', 'Связаться с нами'];
  const cbTgList = ['Каталоги', 'Расчёт', 'Инструкции', 'Адреса магазинов', 'Акции, новинки', 'Оценка качества', 'Связь с экспертами'];
  const cbIcon = {
    vk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.8 17.5h1.2s.4 0 .6-.3c.2-.2.2-.6.2-.6s0-1.8.8-2.1c.8-.3 1.9 1.7 3 2.5.9.6 1.5.5 1.5.5l3-.1s1.6-.1.8-1.3c-.1-.1-.5-1-2.4-2.7-2-1.8-1.7-1.5.7-4.6 1.5-2 2.1-3.2 1.9-3.7-.2-.5-1.3-.4-1.3-.4h-3.4s-.3 0-.4.2c-.2.2-.3.6-.3.6s-.5 1.4-1.2 2.6c-1.5 2.5-2.1 2.6-2.3 2.5-.6-.4-.4-1.5-.4-2.3 0-2.5.4-3.5-.7-3.8-.4-.1-.6-.2-1.6-.2-1.2 0-2.2 0-2.8.3-.4.2-.7.6-.5.6.2 0 .8.1 1.1.5.4.5.4 1.6.4 1.6s.2 3.1-.5 3.5c-.5.3-1.2-.3-2.6-2.6-.7-1.3-1.3-2.7-1.3-2.7s-.1-.3-.3-.4c-.2-.2-.6-.2-.6-.2H3.2s-.5 0-.6.2c-.2.2 0 .6 0 .6s2.6 6.1 5.6 9.2c2.7 2.8 5.8 2.6 5.8 2.6z"/></svg>',
    tg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.5 4.3 2.9 11.4c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.8-1.5-1.4zM8.7 13.9l9.7-6.1c.5-.3.9-.1.6.2l-8.3 7.5-.3 3.4-1.7-5z"/></svg>'
  };

  function cbMenu(extra) {
    return `<div class="cb-keys${extra || ''}">${cbButtons.map(t => `<span>${esc(t)}</span>`).join('')}</div>`;
  }

  function phoneMock(kind, name, label) {
    const avatar = '<img class="cb-ava" src="assets/chatbot/stp-chatbot-logo.webp" alt="">';
    let inner = '';
    if (kind === 'tg') {
      inner = `<div class="cb-app is-tg">
        <div class="cb-top">${avatar}<div><b>Чат-бот StP</b><small>бот</small></div><i class="cb-msgr">${cbIcon.tg}</i></div>
        <div class="cb-chat">
          <div class="cb-card">
            <img class="cb-card-img" src="assets/chatbot/stp-chatbot-logo.webp" alt="Красный робот StP, стартовая карточка чат-бота">
            <p class="cb-card-title">Чат-бот StP: тишина и комфорт в пару кликов!</p>
            <ul class="cb-card-list">${cbTgList.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          </div>
          ${cbMenu(' is-tg')}
        </div>
        <div class="cb-input"><span>Сообщение</span><i></i></div>
      </div>`;
    } else {
      inner = `<div class="cb-app is-vk">
        <div class="cb-top">${avatar}<div><b>Чат-бот StP</b><small>ВКонтакте</small></div><i class="cb-msgr">${cbIcon.vk}</i></div>
        <div class="cb-chat">
          <div class="cb-msg">
            <p>Привет! Я чат-бот StP, твой персональный консультант по тишине и акустическому комфорту</p>
          </div>
          ${cbMenu(' is-vk')}
        </div>
        <div class="cb-input"><span>Сообщение</span><i></i></div>
      </div>`;
    }
    return `<figure class="cb-device">
      <div class="cb-device-body">
        <div class="cb-screen"><i class="cb-speaker" aria-hidden="true"></i>${inner}</div>
      </div>
      <figcaption class="cb-device-cap"><span class="cb-badge is-${kind}">${cbIcon[kind]}</span><span>${esc(name)}</span>${label ? `<small>${esc(label)}</small>` : ''}</figcaption>
    </figure>`;
  }

  function chatbotCase(s) {
    const sl = s.chatbot.slots;
    const motif = Array.from({ length: 8 }, (_, r) => `<span>${Array.from({ length: 4 }, () => 'ЧАТ-БОТ').join('&nbsp;&nbsp;')}</span>`).join('');
    return { bg: `<div class="cb-motif" aria-hidden="true">${motif}</div><div class="glow"></div>`, body: `
        ${renderCopy(s)}
        <div class="chatbot-visual is-brand">
          <div class="cb-poster el" style="--i:2">
            <img src="assets/chatbot/stp-chatbot-logo.webp" alt="Логотип чат-бота StP: красный робот на чёрном фоне">
          </div>
          <div class="cb-phones el" style="--i:3">
            <figure class="cb-device is-shot">
              <div class="cb-device-body">
                <div class="cb-screen"><img src="assets/chatbot/tg-mobile.webp" alt="Стартовый экран чат-бота StP в Telegram" decoding="async"></div>
              </div>
              <figcaption class="cb-device-cap"><span class="cb-badge is-tg">${cbIcon.tg}</span><span>Telegram</span><small>${esc((sl.tg && sl.tg.label) || '@StP_russia_bot')}</small>${sl.vk && sl.vk.label ? `<small class="cb-vk-link">ВКонтакте · ${esc(sl.vk.label)}</small>` : ''}</figcaption>
            </figure>
          </div>
        </div>` };
  }

  /* Блок-схема единого контура Битрикс24: узлы и связи со стрелками, обратный путь ответа в каналы клиента. */
  function flowchartCase(s) {
    const f = s.flowchart;
    const [mail, chat] = f.sources;
    const [agent, b24, robots, reply] = f.steps;
    const node = (n, cls, extra) => `<div class="fg-node is-${n.status} ${cls}"><div class="fc-top"><strong>${esc(n.title)}</strong>${n.badge ? `<em class="fc-pill is-${n.status}">${esc(n.badge)}</em>` : ''}</div><p>${esc(n.sub)}</p>${extra || ''}</div>`;
    const legend = f.legend ? `<div class="fc-legend el" style="--i:2">${f.legend.map(l => `<span class="fc-leg is-${l.kind}"><i></i>${esc(l.label)}</span>`).join('')}</div>` : '';
    // Координаты в системе 1024×880.
    const links = `<svg class="fg-links" viewBox="0 0 1024 880" aria-hidden="true">
      <defs>
        <marker id="fg-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5b7390"/></marker>
        <marker id="fg-ag" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#129456"/></marker>
        <marker id="fg-ad" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#c27a08"/></marker>
        <marker id="fg-ar" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#007bc7"/></marker>
      </defs>
      <path class="fg-l" d="M239 182V208H400V234" marker-end="url(#fg-a)"/>
      <path class="fg-l" d="M755 182V208H570V234" marker-end="url(#fg-a)"/>
      <path class="fg-l" d="M485 368V428" marker-end="url(#fg-a)"/>
      <path class="fg-l" d="M485 548V582" marker-end="url(#fg-a)"/>
      <path class="fg-l" d="M485 684V718" marker-end="url(#fg-a)"/>
      <path class="fg-l is-return" d="M720 776H990V36H755V68" marker-end="url(#fg-ar)"/>
      <path class="fg-l is-return" d="M990 36H239V68" marker-end="url(#fg-ar)"/>
    </svg>`;
    return { bg: `<div class="glow"></div>`, body: `
        ${renderCopy(s)}
        <div class="fg-visual el" style="--i:2">
          ${legend}
          <div class="fg-canvas">
            ${links}
            ${node(mail, 'fg-mail')}
            ${node(chat, 'fg-chat')}
            ${node(agent, 'fg-agent')}
            ${node(b24, 'fg-b24')}
            ${node(robots, 'fg-robots')}
            ${node(reply, 'fg-reply')}
            <span class="fg-tag is-return fg-tag-return">ответ возвращается в канал клиента</span>
          </div>
        </div>` };
  }

  /* Амбассадор нейросетей: инструменты и облако того, что с ними делается. */
  function ambassadorCase(s) {
    const a = s.ambassador;
    const tools = a.tools.map(t => `<div class="amb-tool"><img src="${t.src}" alt="" decoding="async"><span>${esc(t.name)}</span></div>`).join('');
    const cloud = a.cloud.map(w => `<span class="amb-word${w.accent ? ' is-accent' : ''}" style="font-size:${w.size}px;font-weight:${w.weight}">${esc(w.text)}</span>`).join('');
    return { bg: `<div class="glow"></div>`, body: `
        ${renderCopy(s)}
        <div class="amb-visual el" style="--i:2">
          <div class="amb-tools">${tools}</div>
          <div class="amb-cloud">${cloud}</div>
        </div>` };
  }

  /* Wildberries: интерактивная карусель 11 карточек + витрина магазина + метрики. */
  function wildberriesCase(s) {
    const wb = s.wildberries;
    const slides = wb.carousel.map((c, i) => `<img class="wb-shot${i === 0 ? ' is-on' : ''}" src="${c.src}" alt="${esc(c.alt)}" decoding="async"${i ? ' loading="lazy"' : ''}>`).join('');
    const dots = wb.carousel.map((_, i) => `<button type="button" class="wb-dot${i === 0 ? ' is-on' : ''}" aria-label="Карточка ${i + 1} из ${wb.carousel.length}" aria-selected="${i === 0}" data-i="${i}"></button>`).join('');
    const metrics = wb.metrics.map(m => `<div class="wb-kpi"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join('');
    return { bg: `<div class="glow"></div>`, body: `
        ${renderCopy(s)}
        <div class="wb-visual">
          <div class="wb-carousel el" style="--i:2">
            <div class="wb-card-frame">
              <div class="wb-card-stage">${slides}</div>
              <button type="button" class="wb-nav wb-prev" aria-label="Предыдущая карточка"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
              <button type="button" class="wb-nav wb-next" aria-label="Следующая карточка"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>
              <span class="wb-count">01 / ${pad(wb.carousel.length)}</span>
            </div>
            <div class="wb-dots" role="tablist" aria-label="Слайды карусели карточки">${dots}</div>
          </div>
          <div class="wb-side el" style="--i:3">
            <div class="wb-kpis">${metrics}</div>
            <figure class="wb-store">
              <div class="wb-store-bar" aria-hidden="true"><i></i><i></i><i></i><span>wildberries.ru · ПластикСтарс</span></div>
              <img src="${wb.store.src}" alt="${esc(wb.store.alt)}" decoding="async">
              <figcaption>${esc(wb.store.caption)}</figcaption>
            </figure>
          </div>
        </div>` };
  }

  /* Заглушка кейса без материалов: та же структура кейса, справа отмеченное место под будущий визуал. */
  function placeholderCase(s, logo) {
    return { bg: `<div class="glow"></div>`, body: `
        <div class="copy">
          <div class="brand el" style="--i:0">${logo}</div>
          <h2 class="title el" style="--i:1">${s.title.map(t => `<span>${esc(t)}</span>`).join('')}${s.titleSub ? `<span class="title-sub">${esc(s.titleSub)}</span>` : ''}</h2>
          <p class="what el" style="--i:2">${esc(s.what)}</p>
        </div>
        <div class="ph-visual el" style="--i:2" role="img" aria-label="Место для материалов кейса">
          <div class="ph-frame">
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="12" width="48" height="40" rx="5"/><circle cx="23" cy="26" r="4.5"/><path d="M12 46l14-13 9 8 7-6 10 11"/></svg>
            <p class="ph-title">Материалы скоро появятся</p>
            <p class="ph-note">${esc(s.placeholderNote || '')}</p>
          </div>
        </div>` };
  }

  function dividerCase(s) {
    const brand = s.stp ? `<div class="divider-brand el" style="--i:0"><img src="assets/img/logo-stp.png" alt="StP"></div>` : s.brand ? `<div class="divider-brand divider-brand-text el" style="--i:0">${esc(s.brand)}</div>` : '';
    return { bg: `<div class="glow"></div>`, body: `
      <div class="divider">
        ${brand}
        <div class="divider-num el" style="--i:1">${esc(s.num)}</div>
        <h2 class="divider-title el" style="--i:2">${esc(s.title)}</h2>
        <p class="divider-list el" style="--i:3">${esc(s.inside)}</p>
      </div>` };
  }

  const builders = {
    divider: dividerCase,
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
      const visible = id => D.slides.some(x => x.id === id);
      const arrow = `<svg class="cover-sec-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
      const link = (id, label, cls, count) => `<button type="button" class="cover-sec ${cls}" data-goto="${id}"><span>${esc(label)}</span>${count != null ? `<small>${count}</small>` : ''}${arrow}</button>`;
      const nav = !D.sections ? '' : `<nav class="cover-sections cover-tree el" style="--i:4" aria-label="Разделы портфолио">${D.sections.map(sec => {
        const groups = sec.groups
          ? sec.groups.map(g => ({ title: g.title, ids: g.slides.filter(visible) })).filter(g => g.ids.length)
          : null;
        const own = (sec.slides || []).filter(visible);
        const total = groups ? groups.reduce((n, g) => n + g.ids.length, 0) : own.length;
        if (!total) return '';
        const first = groups ? groups[0].ids[0] : own[0];
        let html = `<div class="cover-group"><div class="cover-group-head">${link(first, sec.title, 'is-head', total)}</div>`;
        /* На обложке подразделы показываем только у StP. У остальных разделов остаётся ссылка на раздел и число слайдов. */
        if (groups && sec.title === 'StP') html += `<ul class="cover-sub">${groups.map(g => `<li>${link(g.ids[0], g.title, 'is-sub', g.ids.length)}</li>`).join('')}</ul>`;
        return html + '</div>';
      }).join('')}</nav>`;
      const about = s.about ? `<div class="about el" style="--i:3">${s.about.map(p => `<p>${esc(p)}</p>`).join('')}</div>`
        : `<p class="sub el" style="--i:2">${esc(s.sub)}</p>`;
      return { bg: wall(s.columns), body: `
        <h1 class="name"><span class="el" style="--i:0">${esc(s.name[0])}</span><span class="el" style="--i:1">${esc(s.name[1])}</span></h1>
        ${s.role ? `<p class="role el" style="--i:2">${esc(s.role)}</p>` : ''}
        ${about}
        <div class="foot el" style="--i:3">${s.link ? `<a href="${s.link.href}" target="_blank" rel="noopener">${esc(s.link.text)}</a>` : ''}<button type="button" class="fs-cta" data-fs><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg><span>На весь экран</span></button><span class="ios-hint">Полный экран: «Поделиться» → «На экран „Домой“»</span></div>
        <p class="hint el" style="--i:3">${esc(s.hint)}</p>
        ${nav}` };
    },
    case(s) {
      const d = s.device || {};
      if (s.tablet) return tabletCase(s);
      if (s.exhibitions) return exhibitionsCase(s);
      if (s.browser) return browserCase(s);
      if (s.chatbot) return chatbotCase(s);
      if (s.flowchart) return flowchartCase(s);
      if (s.ambassador) return ambassadorCase(s);
      if (s.wildberries) return wildberriesCase(s);
      const logo = `${s.logo.src ? `<img src="${s.logo.src}" alt="${esc(s.logo.alt)}" style="height:${s.logo.height}px">` : ''}${s.logo.text ? `<span>${esc(s.logo.text)}</span>` : ''}`;
      if (s.placeholder) return placeholderCase(s, logo);
      const tape = s.decor === 'tape' ? (() => {
        const words = s.tape.map(w => `<b>${esc(w)}</b><i></i>`).join('');
        return `${s.tapeRows === 1 ? '' : `<div class="tape t2" aria-hidden="true"><div class="run">${words.repeat(6)}</div></div>`}<div class="tape t1" aria-hidden="true"><div class="run">${words.repeat(6)}</div></div>`; })() : '';
      return { bg: `<div class="glow"></div>${tape}`, body: `
        <div class="copy">
          <div class="brand el" style="--i:0">${logo}</div>
          <h2 class="title el" style="--i:1">${s.title.map(t => `<span>${esc(t)}</span>`).join('')}${s.titleSub ? `<span class="title-sub">${esc(s.titleSub)}</span>` : ''}</h2>
          <p class="what el" style="--i:2">${esc(s.what)}</p>
          <dl class="story el" style="--i:3">${s.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          ${s.who ? `<p class="who el" style="--i:4">${esc(s.who)}</p>` : ''}
          ${s.url ? `<a class="url el" style="--i:4" href="https://${s.url}" target="_blank" rel="noopener">${esc(s.url)}</a>` : ''}
        </div>
        <div class="device el ${d.phone ? 'has-phone' : ''}" style="--i:2"><div class="cam"><div class="tilt">
          ${d.laptop ? laptop(d.laptop) : ''}${d.phone ? phone(d.phone) : ''}
        </div></div></div>` };
    },
    /* Сторонние проекты: колонки строятся по массиву projects, число колонок = числу проектов. */
    side(s) {
      const logo = l => `${l && l.src ? `<img src="${l.src}" alt="${esc(l.alt || '')}" style="height:${l.height}px">` : ''}`;
      const cols = s.projects.map((p, i) => {
        const t = p.tone || {};
        const vars = [t.bg && `--pbg:${t.bg}`, t.ink && `--pink:${t.ink}`, t.muted && `--pmuted:${t.muted}`, t.line && `--pline:${t.line}`,
          t.font && `--pfont:${t.font}`, t.weight && `--pweight:${t.weight}`].filter(Boolean).join(';');
        return `<article class="sp-col el${p.phone ? ' has-phone' : ''}" id="sp-${esc(p.id)}" style="--i:${i + 1};${vars}"${p.frame ? ` data-frame="${p.frame}"` : ''}>
          <div class="sp-head">
            <div class="sp-brand">${logo(p.logo)}</div>
            <h3 class="sp-name">${esc(p.name)}</h3>
            <p class="sp-desc">${esc(p.desc)}</p>
            ${p.url ? `<a class="sp-url" href="https://${p.url}" target="_blank" rel="noopener">${esc(p.url)}</a>` : ''}
          </div>
          <div class="sp-devices">
            ${p.laptop ? laptop(p.laptop) : ''}${p.phone ? phone(p.phone) : ''}
          </div>
        </article>`;
      }).join('');
      return { bg: '', body: `
        <header class="sp-top el" style="--i:0"><h2 class="sp-title">${esc(s.title)}</h2></header>
        <div class="sp-grid" style="--n:${s.projects.length}">${cols}</div>` };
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

  // Скрытые слайды (например, без готовых скриншотов) не попадают в презентацию, содержание и ссылки.
  D.slides = D.slides.filter(s => !s.hidden);
  const anchorOf = s => s.anchor || s.id;

  const S = D.slides.map((s, idx) => {
    const sec = el('section', `slide ${s.type}${s.stand ? ' stand' : ''}${s.placeholder ? ' placeholder' : ''}`);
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
    if (!opts.fromHash) history.replaceState(null, '', '#' + anchorOf(next.data));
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
    if (tocOpen() || e.target.closest('#toc, #toc-btn, .cover-sec, .ex-shot, .ex-lightbox')) { p0 = null; return; } const dx = e.clientX - p0.x, dy = e.clientY - p0.y; const start = p0; p0 = null;
    if (e.target.closest('a,button')) return;
    // Интерактивные слайды (мерч) сами решают, что делать с касанием или кликом по предмету.
    const M = window.DECK_MERCH;
    const onItem = !!(M && M.claimsTap && M.claimsTap(e, start));
    if (FS.firstGesture()) { if (onItem && M.onTap) M.onTap(e, start); return; }
    if (onItem) { if (M.onTap) M.onTap(e, start); return; }   // первое касание только разворачивает на весь экран
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) { dx < 0 ? next() : prev(); return; }
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && performance.now() - start.t < 600) { e.clientX < innerWidth * 0.3 ? prev() : next(); }
  });
  /* Адрес слайда: постоянное имя (#merch) или старый номер (#3). Имя не зависит от порядка слайдов. */
  function resolveHash(h = location.hash) {
    let key = h.replace(/^#/, '');
    try { key = decodeURIComponent(key); } catch (e) {}
    key = key.trim();
    if (!key) return 0;
    if (/^\d+$/.test(key)) { const n = parseInt(key, 10); return n >= 1 && n <= N ? n - 1 : -1; }
    const k = key.toLowerCase();
    return S.findIndex(sl => anchorOf(sl.data).toLowerCase() === k || sl.data.id.toLowerCase() === k
      || (sl.data.aliases || []).some(a => a.toLowerCase() === k));
  }
  addEventListener('hashchange', () => { const i = resolveHash(); if (i >= 0) go(i, { fromHash: true }); });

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
      const secIds = (sec.groups ? sec.groups.flatMap(g => g.slides) : (sec.slides || [])).filter(id => indexOf(id) >= 0);
      if (!secIds.length) continue;
      html += `<section class="toc-sec"><h3>${esc(sec.title)}</h3>`;
      if (sec.groups) {
        for (const g of sec.groups) {
          const ids = g.slides.filter(id => indexOf(id) >= 0);
          if (!ids.length) continue;
          /* Если в подразделе один слайд с тем же названием, заголовок подраздела не повторяем. */
          const only = ids.length === 1 ? slideTitle(S[indexOf(ids[0])]).trim() : '';
          if (g.tocHeading) html += '<h4 class="toc-separated">' + esc(g.tocHeading) + '</h4>';
          else if (only !== g.title.trim()) html += `<h4>${esc(g.title)}</h4>`;
          html += `<ul class="toc-list">${ids.map(tocItem).join('')}</ul>`;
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

  /* ----- экраны планшета на слайдах стендов ----- */
  (() => {
    const DELAY = 4200;
    const tabs = S.filter(sl => sl.data.tablet || sl.data.browser || sl.data.chatbot).map(sl => {
      const shots = [...sl.node.querySelectorAll('.tb-shot')];
      const dots = [...sl.node.querySelectorAll('.tb-dot')];
      return { sl, shots, dots, i: 0, timer: 0 };
    });
    if (!tabs.length) return;
    const show = (t, n) => {
      t.i = (n + t.shots.length) % t.shots.length;
      t.shots.forEach((im, k) => im.classList.toggle('is-on', k === t.i));
      t.dots.forEach((b, k) => { b.classList.toggle('is-on', k === t.i); b.setAttribute('aria-selected', String(k === t.i)); });
    };
    const stop = t => { clearTimeout(t.timer); t.timer = 0; };
    const plan = t => {
      stop(t);
      if (RM.matches || t.shots.length < 2 || document.hidden || S[cur] !== t.sl) return;
      t.timer = setTimeout(() => { show(t, t.i + 1); plan(t); }, DELAY);
    };
    tabs.forEach(t => {
      t.dots.forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        show(t, parseInt(b.dataset.i, 10));
        plan(t);
      }));
    });
    const sync = () => tabs.forEach(t => { if (S[cur] === t.sl) plan(t); else stop(t); });
    document.addEventListener('deck:settled', sync);
    document.addEventListener('visibilitychange', sync);
    RM.addEventListener?.('change', sync);
    sync();
  })();


  /* ----- автопереключение карусели Wildberries ----- */
  (() => {
    const DELAY = 3200;
    const cars = S.filter(sl => sl.data.wildberries).map(sl => {
      const shots = [...sl.node.querySelectorAll('.wb-shot')];
      const dots = [...sl.node.querySelectorAll('.wb-dot')];
      const count = sl.node.querySelector('.wb-count');
      const prevBtn = sl.node.querySelector('.wb-prev');
      const nextBtn = sl.node.querySelector('.wb-next');
      return { sl, shots, dots, count, prevBtn, nextBtn, i: 0, timer: 0 };
    });
    if (!cars.length) return;
    const show = (c, n) => {
      c.i = (n + c.shots.length) % c.shots.length;
      c.shots.forEach((im, k) => im.classList.toggle('is-on', k === c.i));
      c.dots.forEach((b, k) => { b.classList.toggle('is-on', k === c.i); b.setAttribute('aria-selected', String(k === c.i)); });
      if (c.count) c.count.textContent = `${pad(c.i + 1)} / ${pad(c.shots.length)}`;
    };
    const stop = c => { clearTimeout(c.timer); c.timer = 0; };
    const plan = c => {
      stop(c);
      if (RM.matches || c.shots.length < 2 || document.hidden || S[cur] !== c.sl) return;
      c.timer = setTimeout(() => { show(c, c.i + 1); plan(c); }, DELAY);
    };
    cars.forEach(c => {
      c.dots.forEach(b => b.addEventListener('click', e => { e.stopPropagation(); show(c, parseInt(b.dataset.i, 10)); plan(c); }));
      c.prevBtn?.addEventListener('click', e => { e.stopPropagation(); show(c, c.i - 1); plan(c); });
      c.nextBtn?.addEventListener('click', e => { e.stopPropagation(); show(c, c.i + 1); plan(c); });
    });
    const sync = () => cars.forEach(c => { if (S[cur] === c.sl) plan(c); else stop(c); });
    document.addEventListener('deck:settled', sync);
    document.addEventListener('visibilitychange', sync);
    RM.addEventListener?.('change', sync);
    sync();
  })();


  /* ----- фото с выставок: просмотр крупно ----- */
  (() => {
    const shots = [...stage.querySelectorAll('.ex-shot')];
    if (!shots.length) return;
    const photos = shots.map(b => { const im = b.querySelector('img'); return { src: im.getAttribute('data-full') || im.getAttribute('src'), alt: im.getAttribute('alt') || '' }; });
    const box = el('div', 'ex-lightbox');
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Фото с выставок');
    const arrow = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d > 0 ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'}"/></svg>`;
    box.innerHTML = `<button type="button" class="ex-lb-close" aria-label="Закрыть"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <button type="button" class="ex-lb-nav ex-lb-prev" aria-label="Предыдущее фото">${arrow(-1)}</button>
      <figure class="ex-lb-figure"><img alt="" decoding="async"></figure>
      <button type="button" class="ex-lb-nav ex-lb-next" aria-label="Следующее фото">${arrow(1)}</button>
      <div class="ex-lb-count" aria-live="polite"></div>`;
    document.body.appendChild(box);
    const img = box.querySelector('img');
    const count = box.querySelector('.ex-lb-count');
    let idx = 0, opener = null;
    const isOpen = () => !box.hidden;
    const show = n => {
      idx = (n + photos.length) % photos.length;
      img.src = photos[idx].src;
      img.alt = photos[idx].alt;
      count.textContent = `${idx + 1} / ${photos.length}`;
    };
    const open = (n, from) => {
      opener = from || null;
      show(n);
      box.hidden = false;
      requestAnimationFrame(() => box.classList.add('is-open'));
      box.querySelector('.ex-lb-close').focus({ preventScroll: true });
    };
    const close = () => {
      if (!isOpen()) return;
      box.classList.remove('is-open');
      box.hidden = true;
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    };
    shots.forEach((b, i) => b.addEventListener('click', e => { e.stopPropagation(); open(i, b); }));
    box.addEventListener('click', e => {
      e.stopPropagation();
      if (e.target.closest('.ex-lb-close')) { close(); return; }
      if (e.target.closest('.ex-lb-prev')) { show(idx - 1); return; }
      if (e.target.closest('.ex-lb-next')) { show(idx + 1); return; }
      if (!e.target.closest('.ex-lb-figure img')) close();
    });
    // Пока открыт просмотр, стрелки, пробел и Esc управляют им, а не листают слайды.
    addEventListener('keydown', e => {
      if (!isOpen()) return;
      const k = e.key;
      if (k === 'Escape') { e.preventDefault(); close(); }
      else if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown') { e.preventDefault(); show(idx + 1); }
      else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { e.preventDefault(); show(idx - 1); }
      else if (k === ' ' || k === 'Spacebar') {
        e.preventDefault();
        if (!(e.target instanceof Element && e.target.closest('.ex-lightbox button'))) show(idx + 1);
      } else if (k === 'Home') { e.preventDefault(); show(0); }
      else if (k === 'End') { e.preventDefault(); show(photos.length - 1); }
      else if (k === 'Tab') {
        const f = [...box.querySelectorAll('button')];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        e.stopImmediatePropagation();
        return;
      } else return;
      e.stopImmediatePropagation();
    }, true);
    document.addEventListener('deck:settled', close);
  })();

  /* ----- старт ----- */
  const params = new URLSearchParams(location.search);
  const startHash = resolveHash();
  const startAt = startHash >= 0 ? startHash : 0;
  const ready = Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]);
  ready.then(() => {
    document.documentElement.classList.remove('booting');
    go(startAt, { force: true, dir: 1, instant: params.has('instant') });
    const auto = parseInt(params.get('auto'), 10);
    if (auto > 0) { setInterval(() => { if (cur < N - 1) next(); }, auto); }
  });
  window.__deck = { go, get cur() { return cur; }, N, S };
})();
