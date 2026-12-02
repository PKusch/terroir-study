import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// Every name a screen imports is used, so dead code does not pile up as the
// diagrams grow. Reads the files as text: a name must appear again after its
// import line.
const files = [];
const walk = (dir) => {
  for (const f of readdirSync(new URL(dir, import.meta.url), { withFileTypes: true })) {
    if (f.isDirectory()) walk(`${dir}${f.name}/`);
    else if (/\.(jsx?|mjs)$/.test(f.name)) files.push(`${dir}${f.name}`);
  }
};
walk("../src/");

test("no file imports a name it never uses", () => {
  const unused = [];
  for (const f of files) {
    const s = readFileSync(new URL(f, import.meta.url), "utf8");
    for (const m of s.matchAll(/import \{([^}]+)\} from/g)) {
      for (const part of m[1].split(",")) {
        const name = part.trim().split(/\s+as\s+/).pop();
        if (!name) continue;
        const uses = s.match(new RegExp(`\\b${name.replace(/\$/g, "\\$")}\\b`, "g"))?.length ?? 0;
        if (uses < 2) unused.push(`${f.replace("../src/", "")}: ${name}`);
      }
    }
  }
  assert.deepEqual(unused, []);
});
