/* Arts & Culture discovery deck: navigation, scaling and builds.
   Keys: → / Space / PageDown next · ← / PageUp back · Home / End
         F fullscreen · N speaker notes                                   */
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
  let cur = -1;
  const timers = new Map();

  slides.forEach((s, i) => {
    const pg = s.querySelector('.pg');
    if (pg) pg.textContent = `${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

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
    progress.style.transform = `scaleX(${(n + 1) / total})`;
    history.replaceState(null, '', `#${n + 1}`);
    renderNotes();
  }

  function renderNotes() {
    const a = slides[cur].querySelector('aside.notes');
    const next = slides[cur + 1] && slides[cur + 1].querySelector('h1, h2');
    notes.innerHTML =
      `<div class="meta"><span>Slide ${cur + 1} of ${total}</span><span>${next ? 'Next: ' + next.textContent.trim() : 'End'}</span></div>` +
      (a ? a.innerHTML : '<p>No notes.</p>');
  }

  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(k)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(total - 1);
    else if (k === 'f' || k === 'F') {
      document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    }
    else if (k === 'n' || k === 'N') notes.classList.toggle('open');
  });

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
  addEventListener('hashchange', () => go(parseInt(location.hash.slice(1), 10) - 1 || 0));
  // printing: show every slide fully built
  addEventListener('beforeprint', () => slides.forEach((s) => s.classList.add('on')));
  addEventListener('afterprint', () => slides.forEach((s, i) => i !== cur && s.classList.remove('on')));

  fit();
  go((parseInt(location.hash.slice(1), 10) || 1) - 1, true);
})();
