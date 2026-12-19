import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// Words on the page (not map or diagram lettering, which is drawn to scale)
// are never set smaller than 11px, on any screen.
test("no text on the page is smaller than 11px", () => {
  const walk = (dir) => readdirSync(new URL(dir, import.meta.url), { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walk(`${dir}${f.name}/`) : [`${dir}${f.name}`]));
  const small = [];
  for (const f of walk("../src/").filter((x) => /\.(jsx|js|css)$/.test(x)))
    for (const m of readFileSync(new URL(f, import.meta.url), "utf8").matchAll(/font(?:Size|-size): ?"?(\d+(?:\.\d+)?)px/g))
      if (Number(m[1]) < 11) small.push(`${f}: ${m[0]}`);
  assert.deepEqual(small, []);
});
