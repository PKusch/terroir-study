import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// Small text needs a contrast of at least 4.5 to 1 against its background
// (WCAG AA). These are the app's text colours and its darkest-to-lightest
// dark backgrounds.
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const TEXT = ["#8e8479", "#a98d69", "#B8B0A0", "#D5D0C4", "#E8E4D9", "#C4A962"];
const BACKGROUNDS = ["#141212", "#151310", "#101418", "#1f1c18"];

test("every text colour reads at 4.5:1 or better on every dark background", () => {
  for (const t of TEXT) for (const b of BACKGROUNDS) assert.ok(ratio(t, b) >= 4.5, `${t} on ${b}: ${ratio(t, b).toFixed(2)}`);
});

test("the two old, too-faint greys are gone from the screens", () => {
  const files = [];
  const walk = (dir) => { for (const f of readdirSync(new URL(dir, import.meta.url), { withFileTypes: true })) f.isDirectory() ? walk(`${dir}${f.name}/`) : files.push(`${dir}${f.name}`); };
  walk("../src/");
  const left = files.filter((f) => /#7a7268|#8B7355/i.test(readFileSync(new URL(f, import.meta.url), "utf8")));
  assert.deepEqual(left, []);
});

test("the tan label colour also reads on a selected card, and the older, darker tan is not used for text", () => {
  for (const b of ["#26221c", "#2a2520"]) assert.ok(ratio("#a98d69", b) >= 4.5, b);
  const walk = (dir) => readdirSync(new URL(dir, import.meta.url), { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walk(`${dir}${f.name}/`) : [`${dir}${f.name}`]));
  const left = walk("../src/").filter((f) => f.endsWith(".jsx") && /(?<![\w-])color:[^,}]*#9c815f/i.test(readFileSync(new URL(f, import.meta.url), "utf8")));
  assert.deepEqual(left, []);
});

test("text on the green, red and gold answer boxes reads at 4.5:1 or better", () => {
  for (const b of ["#1a3a2a", "#3a1a1a", "#3a2f1a"]) for (const t of ["#B8B0A0", "#D5D0C4"]) assert.ok(ratio(t, b) >= 4.5, `${t} on ${b}`);
  for (const [t, b] of [["#7BC47B", "#1a3a2a"], ["#C47B7B", "#3a1a1a"], ["#C4A962", "#3a2f1a"]]) assert.ok(ratio(t, b) >= 4.5, `${t} on ${b}`);
});
