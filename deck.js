/* Arts & Culture discovery deck: navigation, scaling and builds.
   Keys: → / Space / PageDown next · ← / PageUp back · Home / End
         F fullscreen · N speaker notes (opens in its own window)         */
(() => {
  document.documentElement.classList.add('js');

  /* ---------- icons: 24px grid, outlined. Each part draws in turn. ----------
     Where one shape sits behind another, the back line stops short of the
     front shape (see "stack", "people", "talk"). */
  const ICONS = {
    calendar: [
      '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/>',
      '<path d="M8 3v2.5"/>', '<path d="M16 3v2.5"/>',
      '<path d="M4 9.5h16"/>',
      '<path d="M9 14.5l2 2 4-4"/>'
    ],
    search: [
      '<circle cx="10.5" cy="10.5" r="6.5"/>',
      '<path d="M15.1 15.1l5.4 5.4"/>'
    ],
    stack: [
      '<path d="M7 7h12v14H7z"/>',
      '<path d="M4.5 17H4V3h12v1.5"/>',
      '<path d="M10 11h6"/>', '<path d="M10 14h6"/>', '<path d="M10 17h4"/>'
    ],
    people: [
      '<circle cx="9" cy="8.5" r="3"/>',
      '<path d="M3 20.5c0-3.9 2.7-6.5 6-6.5s6 2.6 6 6.5z"/>',
      '<circle cx="16.5" cy="6.5" r="2.5"/>',
      '<path d="M14 12.2c.8-.5 1.6-.7 2.5-.7 2.8 0 5 2.1 5 5.5v1H18"/>'
    ],
    chart: [
      '<path d="M4 4v16h16"/>',
      '<path d="M7.5 15l3.5-4 3 2.5 5-6"/>',
      '<path d="M15.5 7.5H19V11"/>'
    ],
    report: [
      '<path d="M6 3h8l5 5v13H6z"/>',
      '<path d="M14 3v5h5"/>',
      '<path d="M9 12h7"/>', '<path d="M9 15.5h7"/>', '<path d="M9 19h4"/>'
    ],
    gantt: [
      '<path d="M3.5 3.5v17"/>',
      '<path d="M6.5 7h7"/>', '<path d="M9 12h9"/>', '<path d="M12.5 17h7.5"/>'
    ],
    coin: [
      '<circle cx="12" cy="12" r="9"/>',
      '<path d="M14.5 9.3c-.5-.9-1.4-1.4-2.5-1.4-1.5 0-2.5.8-2.5 1.9 0 2.6 5 1.4 5 4.2 0 1.2-1.1 2.1-2.5 2.1-1.2 0-2.2-.5-2.7-1.4"/>',
      '<path d="M12 6v1.9"/>', '<path d="M12 16.1V18"/>'
    ],
    screen: [
      '<rect x="3" y="4" width="18" height="12" rx="1.5"/>',
      '<path d="M9 21l3-5 3 5"/>',
      '<path d="M7 12.5l3-3 2.5 2 4.5-4"/>'
    ],
    talk: [
      '<path d="M5 8h8a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9.5L6 20v-3H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z"/>',
      '<path d="M8 5.5v-1a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V10a2 2 0 0 1-2 2h-1.5"/>'
    ],
    layout: [
      '<rect x="3" y="4" width="18" height="16" rx="1.5"/>',
      '<path d="M3 8h18"/>',
      '<rect x="6" y="11" width="5" height="6" rx=".5"/>',
      '<path d="M14 12h4"/>', '<path d="M14 15h4"/>'
    ],
    cycle: [
      '<path d="M19.5 9.5A8 8 0 0 0 5.2 8"/>', '<path d="M5 4v4h4"/>',
      '<path d="M4.5 14.5A8 8 0 0 0 18.8 16"/>', '<path d="M19 20v-4h-4"/>'
    ],
    globe: [
      '<circle cx="12" cy="12" r="9"/>',
      '<path d="M12 3c-2.5 2.5-4 5.6-4 9s1.5 6.5 4 9c2.5-2.5 4-5.6 4-9s-1.5-6.5-4-9z"/>',
      '<path d="M3 12h18"/>'
    ],
    clock: [
      '<circle cx="12" cy="12" r="9"/>',
      '<path d="M12 7v5l3.5 2"/>'
    ],
    check: [
      '<circle cx="12" cy="12" r="9"/>',
      '<path d="M8 12.5l2.8 2.8 5.7-5.8"/>'
    ],
    /* flag: the pole grows, then the cloth slides out from behind it */
    flag: (uid) => [
      '<path d="M6 21V3.5"/>',
      `<clipPath id="fc${uid}"><rect x="6" y="0" width="18" height="24"/></clipPath>` +
      `<g clip-path="url(#fc${uid})"><path class="slideout" style="--i:1" d="M6 4.5h11l-2.5 4 2.5 4H6"/></g>`
    ]
  };

  let uid = 0;
  document.querySelectorAll('i[data-icon]').forEach((el) => {
    const def = ICONS[el.dataset.icon];
    if (!def) return;
    const parts = typeof def === 'function' ? def(++uid) : def;
    const body = parts.map((p, i) =>
      p.startsWith('<clipPath') ? p
        : p.replace(/^<(\w+)/, `<$1 class="p" pathLength="1" style="--i:${i}"`)
    ).join('');
    const span = document.createElement('span');
    span.className = 'ico';
    for (const a of el.attributes) if (a.name !== 'data-icon') span.setAttribute(a.name, a.value);
    span.classList.add('ico');
    span.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
    el.replaceWith(span);
  });

  /* ---------- masks: text that slides up/left does so from behind an edge ---------- */
  document.querySelectorAll('[data-a="up"],[data-a="left"]').forEach((el) => {
    if (el.parentElement.classList.contains('m') || el.parentElement.classList.contains('tile')) return;
    const m = document.createElement('div');
    m.className = 'm';
    el.replaceWith(m);
    m.appendChild(el);
  });

  /* ---------- dividing lines: borders become lines that draw in ----------
     Any border not already riding on an animated element is redrawn as a
     line that grows along its length, in build order with its neighbours. */
  document.querySelectorAll('.slide *').forEach((el) => {
    if (el.closest('[data-a], footer, aside, .weeks')) return;
    const cs = getComputedStyle(el);
    const top = cs.borderTopStyle !== 'none' && parseFloat(cs.borderTopWidth) > 0;
    const right = cs.borderRightStyle !== 'none' && parseFloat(cs.borderRightWidth) > 0;
    if (!top && !right) return;
    // read before tagging: computed style is live, and the tag hides the border
    const colour = top ? cs.borderTopColor : cs.borderRightColor;
    if (cs.position === 'static') el.style.position = 'relative';
    el.style.setProperty('--rule', colour);
    el.dataset.a = 'rule';
    el.classList.add(top ? 'rt' : 'rr');
  });

  /* ---------- optional Youth Link LA screenshots ---------- */
  const proof = document.querySelector('.proof');
  if (proof) {
    const imgs = [...proof.querySelectorAll('.shots img')];
    let loaded = 0, settled = 0;
    const done = () => {
      if (++settled === imgs.length) proof.classList.toggle('no-shots', loaded === 0);
    };
    imgs.forEach((img) => {
      const fig = img.closest('figure');
      img.addEventListener('load', () => { loaded++; done(); });
      img.addEventListener('error', () => { fig.remove(); done(); });
      if (img.complete) { img.naturalWidth ? loaded++ : fig.remove(); done(); }
    });
  }

  /* ---------- deck ---------- */
  const stage = document.querySelector('.stage');
  const slides = [...document.querySelectorAll('.slide')];
  const progress = document.querySelector('.progress');
  const notes = document.querySelector('.notes-panel');
  const total = slides.length;
  const count = total - 1; // slide 0 is the blank standby slide
  let cur = -1;
  let started = null; // presentation timer start (ms); null while on standby
  const timers = new Map();

  const two = (n) => String(n).padStart(2, '0');
  slides.forEach((s, i) => {
    const pg = s.querySelector('.pg');
    if (pg) pg.textContent = `${two(i)} / ${two(count)}`; // used when printing

    // assign build order
    let order = 0;
    s.querySelectorAll('[data-a]').forEach((el) => {
      const d = el.dataset.d !== undefined ? Number(el.dataset.d) : 200 + order++ * 90;
      el.style.setProperty('--d', `${d}ms`);
    });
  });

  // week chips
  document.querySelectorAll('.weeks').forEach((w) => {
    const from = +w.dataset.from, to = +w.dataset.to;
    let h = '<span class="label">Week</span>';
    for (let i = 1; i <= 7; i++) h += `<span class="w${i >= from && i <= to ? ' f' : ''}">${i}</span>`;
    w.innerHTML = h;
  });

  /* ---------- held in place: one footer and one week tracker on the stage ---------- */
  const sample = document.querySelector('.slide > footer');
  const foot = document.createElement('footer');
  foot.className = 'hold-foot';
  foot.setAttribute('aria-hidden', 'true');
  foot.innerHTML = `${sample.firstElementChild.outerHTML}<span class="pg"><span class="pgn"></span><span>/ ${two(count)}</span></span>`;
  stage.appendChild(foot);
  const pgn = foot.querySelector('.pgn');

  const weeks = document.createElement('div');
  weeks.className = 'hold-weeks still';
  weeks.setAttribute('aria-hidden', 'true');
  weeks.innerHTML = document.querySelector('.slide .weeks').outerHTML;
  stage.appendChild(weeks);
  const chips = [...weeks.querySelectorAll('.w')];
  chips.forEach((c, i) => c.style.setProperty('--i', i));

  let holdTimer = null;
  function hold(n, dir, instant) {
    const s = slides[n];
    const hasFoot = !!s.querySelector(':scope > footer');
    const wk = s.querySelector('.weeks');

    // page number rolls: up going forward, down going back
    const el = document.createElement('span');
    el.textContent = two(n);
    const old = pgn.lastElementChild;
    if (old && !instant && foot.classList.contains('show') && hasFoot) {
      el.style.transform = `translateY(${dir * 100}%)`;
      pgn.appendChild(el);
      el.getBoundingClientRect();
      el.style.transform = '';
      old.style.transform = `translateY(${-dir * 100}%)`;
      setTimeout(() => old.remove(), 460);
    } else {
      pgn.replaceChildren(el);
    }

    // week tracker: highlight follows the slide; colour shifts chip by chip
    if (wk) {
      const from = +wk.dataset.from, to = +wk.dataset.to;
      weeks.classList.toggle('still', !weeks.classList.contains('show'));
      weeks.firstElementChild.style.setProperty('--c', wk.style.getPropertyValue('--c'));
      chips.forEach((c, i) => c.classList.toggle('f', i + 1 >= from && i + 1 <= to));
    }

    // leaving: slide away now. Arriving: slide in once the slide has landed.
    clearTimeout(holdTimer);
    if (!hasFoot) foot.classList.remove('show');
    if (!wk) weeks.classList.remove('show');
    const arrive = () => {
      if (hasFoot) foot.classList.add('show');
      if (wk) weeks.classList.add('show');
    };
    if (instant) arrive(); else holdTimer = setTimeout(arrive, 420);
  }

  function fit() {
    const s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
    document.documentElement.style.setProperty('--slide-w', `${1600 * s}px`);
  }

  function go(n, instant) {
    n = Math.max(0, Math.min(total - 1, n));
    if (n === cur) return;
    const prev = cur;
    cur = n;
    document.body.classList.toggle('instant', !!instant);

    slides.forEach((s, i) => {
      s.classList.toggle('past', i < n);
      s.classList.toggle('cur', i === n);
      s.setAttribute('aria-hidden', i === n ? 'false' : 'true');
    });

    // outgoing slide keeps its built state until it has slid away
    if (prev >= 0) {
      const out = slides[prev];
      clearTimeout(timers.get(out));
      timers.set(out, setTimeout(() => out.classList.remove('on'), instant ? 0 : 700));
    }
    const inc = slides[n];
    clearTimeout(timers.get(inc));
    inc.classList.remove('on');
    timers.set(inc, setTimeout(() => inc.classList.add('on'), instant ? 30 : 420));

    document.body.classList.toggle('on-dark', slides[n].classList.contains('dark'));
    hold(n, n > prev ? 1 : -1, instant);
    progress.style.transform = `scaleX(${n / count})`;
    history.replaceState(null, '', `#${n}`);

    // timer: held at zero on standby, starts on the first move to slide 1
    if (n === 0) started = null;
    else if (started === null) started = Date.now();
    tick();
    renderNotes();
  }

  function notesHTML() {
    const a = slides[cur].querySelector('aside.notes');
    const next = slides[cur + 1] && slides[cur + 1].querySelector('h1, h2');
    return {
      meta: `<span>${cur === 0 ? 'Standby' : `Slide ${cur} of ${count}`}</span><span>${next ? 'Next: ' + next.textContent.replace(/\s+/g, ' ').trim() : 'End'}</span>`,
      body: a ? a.innerHTML : '<p>No notes.</p>'
    };
  }

  function renderNotes() {
    const n = notesHTML();
    notes.innerHTML = `<div class="meta">${n.meta}</div>${n.body}`;
    renderPopup();
  }

  /* ---------- speaker notes in their own window ----------
     A popup with minimal browser UI that can be dragged to another monitor.
     It is driven from here, so it works from file:// as well as a server. */
  let pop = null;

  function popOpen() { return pop && !pop.closed; }

  function openNotesWindow() {
    if (popOpen()) { pop.focus(); return true; }
    const w = 720, h = 520;
    pop = window.open('', 'dac-speaker-notes',
      `popup=yes,width=${w},height=${h},left=${screenX + 40},top=${screenY + 40}`);
    if (!pop) return false; // blocked: caller falls back to the drawer
    const d = pop.document;
    d.open();
    d.write(`<!doctype html><html><head><meta charset="utf-8"><title>Speaker notes · Arts & Culture discovery</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; margin: 0; }
  body { background: #111318; color: #D7DCE4; font: 22px/1.55 "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif; padding: 26px 32px 40px; }
  .bar { display: flex; justify-content: space-between; gap: 24px; align-items: baseline; padding-bottom: 14px; border-bottom: 1px solid #2A2F39; margin-bottom: 22px; }
  .meta { display: flex; flex: 1; justify-content: space-between; gap: 24px; font: 600 13px/1.3 Bahnschrift, "DIN Alternate", "Arial Narrow", sans-serif; letter-spacing: .16em; text-transform: uppercase; color: #7C8594; }
  .meta span:last-child { color: #7CC3EE; text-align: right; }
  .clock { font: 600 22px/1 Bahnschrift, "DIN Alternate", "Arial Narrow", sans-serif; letter-spacing: .06em; color: #FFFFFF; cursor: pointer; }
  .body p + p { margin-top: 16px; }
  .hint { margin-top: 30px; font-size: 13px; color: #5B6472; }
  .size { position: fixed; right: 18px; bottom: 14px; display: flex; gap: 6px; }
  .size button { background: #1C1F26; color: #B9C0CC; border: 0; width: 34px; height: 30px; font: 16px/1 inherit; cursor: pointer; border-radius: 3px; }
</style></head><body>
<div class="bar"><div class="meta"></div><div class="clock" title="Click to restart the timer">00:00</div></div>
<div class="body"></div>
<p class="hint">← → or a clicker change slides from this window too. Click the timer to restart it.</p>
<div class="size"><button data-z="-2" aria-label="Smaller text">A−</button><button data-z="2" aria-label="Larger text">A+</button></div>
</body></html>`);
    d.close();
    pop.addEventListener('keydown', (e) => onKey(e, true));
    d.querySelector('.clock').addEventListener('click', () => { if (cur > 0) started = Date.now(); tick(); });
    d.querySelectorAll('.size button').forEach((b) => b.addEventListener('click', () => {
      const px = parseFloat(pop.getComputedStyle(d.body).fontSize) + Number(b.dataset.z);
      d.body.style.fontSize = Math.max(14, Math.min(40, px)) + 'px';
    }));
    renderPopup();
    return true;
  }

  function renderPopup() {
    if (!popOpen()) return;
    const n = notesHTML();
    const d = pop.document;
    d.querySelector('.meta').innerHTML = n.meta;
    d.querySelector('.body').innerHTML = n.body;
    d.defaultView.scrollTo(0, 0);
  }

  function tick() {
    if (!popOpen()) return;
    const s = started === null ? 0 : Math.floor((Date.now() - started) / 1000);
    pop.document.querySelector('.clock').textContent =
      `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
  setInterval(tick, 250);
  addEventListener('beforeunload', () => { if (popOpen()) pop.close(); });

  function onKey(e, fromNotes) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(k)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(total - 1);
    else if ((k === 'f' || k === 'F') && !fromNotes) {
      document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    }
    else if ((k === 'n' || k === 'N') && !fromNotes) {
      // own window; if the browser blocks popups, use the in-page drawer instead
      if (!openNotesWindow()) notes.classList.toggle('open');
    }
  }
  addEventListener('keydown', (e) => onKey(e, false));

  // click: right two-thirds forward, left third back
  document.querySelector('.viewport').addEventListener('click', (e) => {
    if (e.clientX < innerWidth / 3) go(cur - 1); else go(cur + 1);
  });

  // swipe
  let sx = null;
  addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
    sx = null;
  });

  addEventListener('resize', fit);
  addEventListener('hashchange', () => go(parseInt(location.hash.slice(1), 10) || 0));
  // printing: show every slide fully built
  addEventListener('beforeprint', () => slides.forEach((s) => s.classList.add('on')));
  addEventListener('afterprint', () => slides.forEach((s, i) => i !== cur && s.classList.remove('on')));

  fit();
  go(parseInt(location.hash.slice(1), 10) || 0, true);
})();
