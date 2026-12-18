/* The page. A real text box holds what you type, so any keyboard works. It is invisible;
   the pieces, the caret and the selection are drawn from its contents. */
(() => {
  'use strict';
  const S = SNUG, $ = id => document.getElementById(id);
  const page = $('page'), marks = $('marks'), caret = $('caret'), box = $('text'), picker = $('theme');
  const NS = 'http://www.w3.org/2000/svg';
  let theme = S.themes[0], size = {}, plan, drawn = [];

  function measure() {
    const w = page.clientWidth, css = getComputedStyle(page);
    const u = w < 600 ? 6 : w < 800 ? 7 : 8;
    const left = parseFloat(css.getPropertyValue('--side')), top = parseFloat(css.getPropertyValue('--top'));
    const rowH = u * theme.rowHeight * Object.values(theme.glyphs)[0].cut.length;
    size = { u, left, top, rowH, step: rowH + theme.lineGap * u, room: (w - left * 2) / u, width: w - left * 2 };
  }

  function draw() {
    const { u, left, top, rowH, step, room, width } = size;
    plan = S.layout(theme, box.value, room);
    const from = box.selectionStart, to = box.selectionEnd, here = plan.caret(box.selectionDirection === 'backward' ? from : to);
    while (drawn.length > plan.rows.length) drawn.pop().el.remove();
    plan.rows.forEach((row, i) => {
      let html = S.rowHTML(theme, row, u);
      if (from !== to) {                                      // selected characters on this row
        const on = plan.spots.slice(from, to).filter(s => s.row === i);
        if (on.length) { const a = on[0].x * u, b = Math.max(on[on.length - 1].end * u, a + 5); html = `<rect class="picked" x="${a}" y="-6" width="${b - a}" height="${rowH + 12}"/>` + html; }
      }
      if (!drawn[i]) {
        const el = document.createElementNS(NS, 'svg');
        el.setAttribute('class', 'line'); marks.append(el); drawn[i] = { el, html: '' };
      }
      const d = drawn[i];
      d.el.setAttribute('width', width); d.el.setAttribute('height', rowH);
      d.el.style.cssText = `left:${left}px;top:${top + i * step}px`;
      if (d.html !== html) { d.el.innerHTML = html; d.html = html; }
    });
    const x = left + here.x * u + (here.x ? 4 : 0), y = top + here.row * step;
    caret.style.cssText = `left:${x}px;top:${y - 4}px;height:${rowH + 8}px`;
    caret.classList.toggle('steady', true); void caret.offsetWidth; caret.classList.toggle('steady', false);   // restart the blink
    caret.hidden = from !== to;
    box.style.top = y - 4 + 'px'; box.style.height = rowH + 8 + 'px';   // keeps the phone's own scrolling aimed at the caret
    page.style.height = Math.ceil(top + plan.rows.length * step + 60) + 'px';
  }

  // Scroll just enough to keep the caret between the guide and the keyboard.
  function follow() {
    const vv = window.visualViewport, head = document.querySelector('header');
    const topEdge = (vv ? vv.offsetTop : 0) + (getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0) + 16;
    const bottomEdge = (vv ? vv.offsetTop + vv.height : innerHeight) - 28;
    const c = caret.hidden ? box.getBoundingClientRect() : caret.getBoundingClientRect();
    if (c.bottom > bottomEdge) scrollBy(0, c.bottom - bottomEdge); else if (c.top < topEdge) scrollBy(0, c.top - topEdge);
  }

  /* ---- typing ---- */
  function tidy() {                                            // drop characters that have no piece, and say so
    let bad = '';
    const keep = s => [...s].filter(c => { const ok = c === '\n' || /\s/.test(c) || theme.glyphs[S.toKey(c)]; if (!ok) bad = c; return ok; }).join('');
    const a = keep(box.value.slice(0, box.selectionStart)), b = keep(box.value.slice(box.selectionStart));
    if (bad) { box.value = a + b; box.setSelectionRange(a.length, a.length); }
    $('say').textContent = bad ? `No piece for ${bad} yet` : '';
  }
  box.addEventListener('input', e => { if (!e.isComposing) tidy(); draw(); follow(); });
  box.addEventListener('compositionend', () => { tidy(); draw(); });
  document.addEventListener('selectionchange', () => { if (document.activeElement === box) draw(); });

  // Up, Down, Home and End follow the drawn lines.
  const nearest = (row, x) => {
    let best = 0, far = Infinity;
    for (let n = 0; n <= box.value.length; n++) { const c = plan.caret(n); if (c.row !== row) continue; const d = Math.abs(c.x - x); if (d < far) { far = d; best = n; } }
    return best;
  };
  let anchor = 0;
  const focusEnd = () => box.selectionDirection === 'backward' ? box.selectionStart : box.selectionEnd;
  function select(from, to) { box.setSelectionRange(Math.min(from, to), Math.max(from, to), to < from ? 'backward' : 'forward'); draw(); }
  box.addEventListener('keydown', e => {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    const now = focusEnd(), c = plan.caret(now), last = plan.caret(box.value.length).row;
    const to = e.key === 'Home' ? nearest(c.row, 0) : e.key === 'End' ? nearest(c.row, 1e6) :
      e.key === 'ArrowUp' ? (c.row ? nearest(c.row - 1, c.x) : 0) : (c.row < last ? nearest(c.row + 1, c.x) : box.value.length);
    const fixed = box.selectionDirection === 'backward' ? box.selectionEnd : box.selectionStart;
    select(e.shiftKey ? fixed : to, to); follow();
  });

  /* ---- clicking and tapping the page ---- */
  function at(e) {
    const r = page.getBoundingClientRect(), last = plan.caret(box.value.length).row;
    const row = Math.floor((e.clientY - r.top - size.top + (size.step - size.rowH) / 2) / size.step);
    return row > last ? box.value.length : nearest(Math.max(0, row), (e.clientX - r.left - size.left) / size.u);
  }
  let dragging = false;
  page.addEventListener('mousedown', e => {
    if (e.button) return;
    e.preventDefault(); box.focus({ preventScroll: true });
    const n = at(e); anchor = e.shiftKey ? (box.selectionDirection === 'backward' ? box.selectionEnd : box.selectionStart) : n;
    dragging = true; select(anchor, n);
  });
  addEventListener('mousemove', e => { if (dragging) select(anchor, at(e)); });
  addEventListener('mouseup', () => { dragging = false; });
  page.addEventListener('click', () => { if (document.activeElement !== box) box.focus({ preventScroll: true }); follow(); });

  // On a computer, typing goes to the page even if it hasn't been clicked.
  addEventListener('keydown', e => {
    const on = document.activeElement;
    if (on === box || on === picker || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length === 1 || e.key === 'Enter' || e.key === 'Backspace') box.focus({ preventScroll: true });
  });

  /* ---- guide and theme ---- */
  function guide() {
    const root = $('guide'), u = innerWidth < 600 ? 2.9 : 4.2, h = u * theme.rowHeight;
    root.textContent = '';
    for (const [name, chars] of theme.guide) {
      const g = document.createElement('div'), t = document.createElement('b'), list = document.createElement('div');
      g.className = 'group'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); t.textContent = name; list.className = 'entries';
      for (const k of chars) {
        const q = theme.glyphs[k], s = document.createElement('span'); s.className = 'entry'; s.dataset.k = k;
        s.innerHTML = `<svg aria-hidden="true" width="${(q.width + Math.max(...q.cut)) * u}" height="${h * q.cut.length}"><path d="${S.outline(S.flat(q), S.ends(q), u, h)}" fill="${q.color}"/></svg>`;
        s.append(k); list.append(s);
      }
      g.append(t, list); root.append(g);
    }
  }
  function fit() { guide(); measure(); draw(); }
  function setTheme(id) {
    theme = S.themes.find(t => t.id === id) || S.themes[0];
    for (const [k, v] of Object.entries(theme.colors)) document.documentElement.style.setProperty('--' + k, v);
    tidy(); fit();
  }
  for (const t of S.themes) picker.add(new Option(t.name, t.id));
  picker.addEventListener('change', () => setTheme(picker.value));
  let was = innerWidth + '/' + devicePixelRatio;              // zooming changes the pixel grid, so redraw then too
  addEventListener('resize', () => { const is = innerWidth + '/' + devicePixelRatio; if (is !== was) { was = is; fit(); } });
  if (window.visualViewport) visualViewport.addEventListener('resize', () => { if (document.activeElement === box) follow(); });

  box.value = '';
  setTheme(S.themes[0].id);
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) box.focus({ preventScroll: true });   // phones wait for a tap
})();
