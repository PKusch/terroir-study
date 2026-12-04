import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// Load the worker in a sandbox and read its routing rule.
const self = { addEventListener() {} };
vm.runInNewContext(readFileSync(new URL("../sw/sw.js", import.meta.url), "utf8"), { self, URL });
const SCOPE = "https://pkusch.github.io/terroir-study/";
const route = (url, method = "GET", mode = "no-cors") => self.routeFor(url, method, mode, SCOPE);

test("pages are fetched fresh, app files come from the saved copy", () => {
  assert.equal(route(SCOPE, "GET", "navigate"), "page");
  assert.equal(route(SCOPE + "assets/index-abc.js"), "asset");
  assert.equal(route(SCOPE + "icon-192.png"), "asset");
});

test("fonts are kept; other sites, other paths and the worker's own files are left alone", () => {
  assert.equal(route("https://fonts.gstatic.com/s/x.woff2"), "font");
  assert.equal(route("https://example.com/x.js"), "skip");
  assert.equal(route("https://pkusch.github.io/other-repo/x.js"), "skip");
  assert.equal(route(SCOPE + "precache.json"), "skip");
  assert.equal(route(SCOPE + "assets/x.js", "POST"), "skip");
});

test("the build lists every file to save", async () => {
  const cfg = readFileSync(new URL("../vite.config.js", import.meta.url), "utf8");
  assert.match(cfg, /precache\.json/);
  assert.match(cfg, /precacheList\(\)/);
});

test("the app manifest is valid and its icons exist", async () => {
  const { existsSync } = await import("node:fs");
  const m = JSON.parse(readFileSync(new URL("../public/manifest.webmanifest", import.meta.url), "utf8"));
  assert.equal(m.start_url, "/terroir-study/");
  assert.equal(m.display, "standalone");
  assert.ok(m.icons.some((i) => i.sizes === "512x512") && m.icons.some((i) => i.purpose === "maskable"));
  for (const i of m.icons) assert.ok(existsSync(new URL(`../public/${i.src}`, import.meta.url)), i.src);
  assert.match(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /rel="manifest"/);
});

test("each build stamps its version into the worker, so phones pick up new deploys", () => {
  const cfg = readFileSync(new URL("../vite.config.js", import.meta.url), "utf8");
  assert.match(cfg, /fileName: 'sw\.js'/);
  assert.match(cfg, /\/\/ Build \$\{version\}/);
});

test("the home-screen shortcuts open real tabs", async () => {
  const { tabFromHash, subFromHash } = await import("../src/tabs.js");
  const { PRINCIPLES } = await import("../src/data/principles.js");
  const m = JSON.parse(readFileSync(new URL("../public/manifest.webmanifest", import.meta.url), "utf8"));
  for (const s of m.shortcuts) {
    const hash = s.url.split("#")[1] ?? "";
    const sub = subFromHash("#" + hash);
    assert.notEqual(tabFromHash("#" + hash), "home", `${s.name}: '${hash}' is not a tab`);
    // A Principles shortcut must name a real topic, or the revision sheet.
    if (hash.startsWith("principles/")) assert.ok(sub === "revise" || PRINCIPLES.some((p) => p.id === sub), `${s.name}: '${sub}'`);
  }
});

test("the sitemap names the live address, and nothing else", () => {
  const xml = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, ["https://pkusch.github.io/terroir-study/"]);
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/);
});
