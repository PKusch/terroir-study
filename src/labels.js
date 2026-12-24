// ─── Names on the zoomed maps ────────────────────────────────────────────────
// Puts each place's name beside its marker without writing over another name,
// covering a marker or running off the edge. Pure; tested without a browser.

const wide = /[A-ZÀ-ÞŠ&—–]/, thin = /[iljtfrI'’.,()\s-]/, broad = /[mwMW]/;

/** Roughly how wide a line of the map's lettering is, erring on the wide side. */
export const textWidth = (s, size) =>
  size * [...s].reduce((n, c) => n + (broad.test(c) ? 0.85 : wide.test(c) ? 0.68 : thin.test(c) ? 0.33 : 0.5), 0);

/** A long name on several lines: what is in brackets goes below, then by words. */
export function linesOf(name, max = 20) {
  const out = [];
  for (const part of name.split(/ (?=\()/)) {
    let line = "";
    for (const word of part.split(" ")) {
      if (line && (line + " " + word).length > max) { out.push(line); line = word; }
      else line = line ? line + " " + word : word;
    }
    out.push(line);
  }
  return out;
}

const overlap = (a, b) =>
  Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

/** Where each name goes. `points` are { name, at: [x, y] }, `view` is the box on
 *  screen, `size` the lettering and `r` the marker's radius, all in map units.
 *  Each result has its lines, its box, and `far` when it needs a line to its marker. */
export function placeLabels(points, view, size, r) {
  const gap = r * 1.8;
  const markers = points.map(({ at: [x, y] }) => ({ x: x - r * 1.3, y: y - r * 1.3, w: r * 2.6, h: r * 2.6 }));
  const options = points.map(({ name, at: [x, y] }, own) => {
    const lines = linesOf(name);
    const w = Math.max(...lines.map((l) => textWidth(l, size)));
    const h = lines.length * size;
    const all = [];
    for (const step of [0, 1, 2, 3, 4, 6, 8, 10]) {
      const d = gap + step * size;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [1, 1], [-1, -1], [-1, 1]]) {
        const box = { x: dx > 0 ? x + d : dx < 0 ? x - d - w : x - w / 2, y: dy > 0 ? y + d : dy < 0 ? y - d - h : y - h / 2, w, h };
        const off = w * h - overlap(box, view);
        const covered = markers.reduce((n, m, i) => n + (i === own ? 0 : overlap(box, m)), 0);
        const side = dx > 0 ? "start" : dx < 0 ? "end" : "middle";
        all.push({ name, lines, box, side, far: step > 0, cost: step * size * size * 0.05 + (dx && dy ? 0.02 : 0) * size * size + off * 20 + covered * 5 });
      }
    }
    return all;
  });
  // Start with everyone's best place, then let each move out of the others' way.
  const best = (list, others) => list.reduce((a, o) => {
    const cost = o.cost + others.reduce((n, p) => n + overlap(o.box, p.box) * 10, 0);
    return cost < a.cost ? { o, cost } : a;
  }, { cost: Infinity }).o;
  const placed = [];
  options.forEach((list) => placed.push(best(list, placed)));
  for (let pass = 0; pass < 12; pass++) {
    options.forEach((list, i) => { placed[i] = best(list, placed.filter((_, j) => j !== i)); });
  }
  return placed;
}
