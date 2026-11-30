import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// Load the worker in a sandbox and read its routing rule.
const self = { addEventListener() {} };
vm.runInNewContext(readFileSync(new URL("../public/sw.js", import.meta.url), "utf8"), { self, URL });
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
