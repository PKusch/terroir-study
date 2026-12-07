// What the home page downloads on a first visit, from a finished build in
// dist/: the page, its entry script, the scripts it preloads and its CSS,
// each gzipped as a server would send them. Fails over the budget, so the
// first load cannot creep back up unnoticed (it reached 229 KB by December
// 2026 before it was trimmed to 145 KB).
//
//   npm run build && npm run size
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const BUDGET_KB = 160;
const dist = new URL("../dist/", import.meta.url);
const html = readFileSync(new URL("index.html", dist), "utf8");
const files = [...new Set([...html.matchAll(/\/terroir-study\/(assets\/[^"]+\.(?:js|css))/g)].map((m) => m[1]))];
let total = gzipSync(html, { level: 9 }).length;
for (const f of files) {
  const size = gzipSync(readFileSync(new URL(f, dist)), { level: 9 }).length;
  total += size;
  console.log(`${(size / 1024).toFixed(1).padStart(7)} KB  ${f}`);
}
const kb = total / 1024;
console.log(`first load: ${kb.toFixed(1)} KB gzip (budget ${BUDGET_KB} KB)`);
if (kb > BUDGET_KB) {
  console.error(`The first load is over its ${BUDGET_KB} KB budget: load the new code only on the screen that needs it.`);
  process.exit(1);
}
