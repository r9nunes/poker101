import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { VERSION_INFO } from "../src/version-info.js";

test("version information uses a separate app build and material edition", () => {
  assert.equal(VERSION_INFO.applicationBuild, "dev-2026.12.02.3");
  assert.equal(VERSION_INFO.materialEdition, "V2");
});

test("footer exposes Portuguese labels populated by the single version source", async () => {
  const [html, app, css] = await Promise.all([
    readFile("index.html", "utf8"),
    readFile("src/app.js", "utf8"),
    readFile("src/app.css", "utf8"),
  ]);
  assert.match(html, /id="application-build"/);
  assert.match(html, /id="material-edition"/);
  assert.match(app, /Aplicação · build \$\{VERSION_INFO\.applicationBuild\}/);
  assert.match(app, /Material \$\{VERSION_INFO\.materialEdition\}/);
  assert.match(css, /\.site-footer p[^}]*flex-wrap:\s*wrap/);
});
