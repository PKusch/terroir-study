// Text colours that can be read on the app's dark screens. Each region has its
// own map colour; many are deep wine reds, fine as a shape on the pale map but
// too dark for words on a near-black page.
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const lum = (hex) => {
  const [r, g, b] = channels(hex).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Contrast between two #rrggbb colours, 1 (the same) to 21 (black on white). */
export function contrast(a, b) {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const CREAM = channels("#E8E4D9");

/** The same hue, mixed with cream only as far as it takes to read at 4.5:1. */
export function readable(hex, background = "#1f1c18") {
  const from = channels(hex);
  for (let mix = 0; mix < 1; mix += 0.05) {
    const out = "#" + from.map((v, i) => Math.round(v + (CREAM[i] - v) * mix).toString(16).padStart(2, "0")).join("");
    if (contrast(out, background) >= 4.5) return out;
  }
  return "#E8E4D9";
}

/** White or near-black, whichever reads better on a coloured block. */
export const inkOn = (hex) => (contrast("#ffffff", hex) >= contrast("#1a1a1a", hex) ? "#ffffff" : "#1a1a1a");
