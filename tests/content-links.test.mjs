import assert from "node:assert/strict";
import test from "node:test";
import { resolveInternalContentLink } from "../src/content/content-links.js";
import { renderMarkdown } from "../src/markdown-renderer.js";

test("resolves the glossary as an in-app reference", () => {
  assert.deepEqual(resolveInternalContentLink("glossary.md"), {
    type: "reference",
    path: "content/v1/glossary.md",
  });
});

test("resolves M05 as an in-app module", () => {
  assert.deepEqual(resolveInternalContentLink("m05-best-five.md"), {
    type: "module",
    id: "m05",
  });
});

test("does not intercept external or unsupported links", () => {
  assert.equal(resolveInternalContentLink("https://example.org/rules"), null);
  assert.equal(resolveInternalContentLink("unmapped.md"), null);
});

test("external Markdown links retain safe new-tab behavior", () => {
  const html = renderMarkdown("[rules](https://example.org/rules)");
  assert.match(html, /href="https:\/\/example\.org\/rules"/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noreferrer noopener"/);
});
