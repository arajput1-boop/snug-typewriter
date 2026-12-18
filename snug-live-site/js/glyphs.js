/* Draws pieces and fits text onto lines, for whichever theme is active. Knows nothing about any one theme. */
window.SNUG = (() => {
  'use strict';
  const themes = [];
  const addTheme = t => themes.push(t);

  // Typographic quotes and dashes read as the plain ones; letters ignore case.
  const toKey = ch =>
    /[\u2018\u2019]/.test(ch) ? "'" : /[\u201C\u201D]/.test(ch) ? '"' : /[\u2010-\u2015]/.test(ch) ? '-' :
    /^[a-z]$/.test(ch) ? ch.toUpperCase() : ch;

  // Outline of a piece. `left` is where each row starts, `right` where it ends, in units.
  function outline(left, right, u, h) {
    const n = v => +v.toFixed(2);
    let d = `M${n(left[0] * u)} 0`;
    right.forEach((x, r) => { d += `H${n(x * u)}V${n((r + 1) * h)}`; });
    for (let r = left.length - 1; r >= 0; r--) d += `H${n(left[r] * u)}V${n(r * h)}`;
    return d + 'Z';
  }
  const flat = g => g.cut.map(() => 0);
  const ends = g => g.cut.map(c => g.width + c);

  /* Text -> rows of pieces, plus the spot each character takes (for the caret and for clicks).
     `room` is the line length in units. Words wrap whole; a word longer than a line breaks. */
  function layout(theme, text, room) {
    const rows = [[]], spots = [];
    let x = 0, cut = null;                                    // cut: the open edge of the piece before, if any
    const row = () => rows.length - 1;
    const down = () => { rows.push([]); x = 0; cut = null; };
    const glyph = ch => theme.glyphs[toKey(ch)];
    const reach = g => Math.max(...g.cut);
    let i = 0;
    while (i < text.length) {
      const ch = text[i];
      if (ch === '\n') { spots[i++] = { row: row(), x, end: x, kind: 'break' }; down(); continue; }
      if (/\s/.test(ch)) { spots[i++] = { row: row(), x, end: x + theme.wordGap, kind: 'space' }; x += theme.wordGap; cut = null; continue; }
      let j = i; while (j < text.length && !/\s/.test(text[j])) j++;
      const word = [...text.slice(i, j)].map(glyph).filter(Boolean);
      const wide = word.reduce((s, g) => s + g.width, 0) + (word.length ? reach(word[word.length - 1]) : 0);
      if (x > 0 && x + wide > room) down();
      for (; i < j; i++) {
        const g = glyph(text[i]);
        if (!g) { spots[i] = { row: row(), x, end: x, kind: 'none' }; continue; }
        if (x > 0 && x + g.width + reach(g) > room) down();
        rows[row()].push({ k: toKey(text[i]), x, left: cut || flat(g) });
        spots[i] = { row: row(), x, end: x + g.width + reach(g), kind: 'piece' };
        x += g.width; cut = g.cut;
      }
    }
    // Where the caret goes before character n
    const caret = n => {
      const before = spots[n - 1], after = spots[n];
      if (!before) return { row: 0, x: 0 };
      if (before.kind === 'break') return { row: before.row + 1, x: 0 };
      if (after && after.kind === 'piece') return { row: after.row, x: after.x };
      return { row: before.row, x: Math.min(before.end, room) };
    };
    return { rows, spots, caret };
  }

  /* One drawn line. Pieces in a word touch, with nothing between them:
     - every edge sits on a whole screen pixel, and neighbours share the very same edge;
     - each piece also runs on a little underneath the next one, so no hairline can show when zoomed.
     The last piece of a word has nothing after it, so its cut stays open. */
  function rowHTML(theme, row, u) {
    const dpr = window.devicePixelRatio || 1, snap = v => +(Math.round(v * dpr) / dpr).toFixed(3);
    const ys = flat(theme.glyphs[Object.keys(theme.glyphs)[0]]).concat(0).map((_, r) => snap(r * u * theme.rowHeight));
    return row.map((p, i) => {
      const g = theme.glyphs[p.k], next = row[i + 1];
      const joined = next && Math.abs(next.x - p.x - g.width) < 1e-6;
      const under = g.width + Math.max(...g.cut) + 0.5;        // always inside the next piece, which is painted on top
      const left = p.left.map(v => snap((p.x + v) * u));
      const right = g.cut.map(c => snap((p.x + (joined ? under : g.width + c)) * u));
      let d = `M${left[0]} ${ys[0]}`;
      right.forEach((x, r) => { d += `H${x}V${ys[r + 1]}`; });
      for (let r = left.length - 1; r >= 0; r--) d += `H${left[r]}V${ys[r]}`;
      return `<path data-k="${p.k === '"' ? '&quot;' : p.k === '&' ? '&amp;' : p.k}" d="${d}Z" fill="${g.color}"/>`;
    }).join('');
  }

  return { themes, addTheme, toKey, outline, flat, ends, layout, rowHTML };
})();
