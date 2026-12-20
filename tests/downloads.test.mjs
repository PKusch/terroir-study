import test from "node:test";
import assert from "node:assert/strict";
import { isDownloadError } from "../src/downloads.js";

test("a failed download is told apart from a fault in the app, in each browser's words", () => {
  for (const m of ["Failed to fetch dynamically imported module: https://x/quiz.js", "error loading dynamically imported module: https://x/quiz.js", "Importing a module script failed."])
    assert.equal(isDownloadError(new TypeError(m)), true, m);
  assert.equal(isDownloadError(new TypeError("Cannot read properties of undefined (reading 'x')")), false);
  assert.equal(isDownloadError(undefined), false);
});
