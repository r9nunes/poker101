import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getRecommendedLearningPath } from "../src/learning/index.js";
import { resolveInternalContentLink } from "../src/content/content-links.js";

test("M00 precedes M01 and the V1 path can still start at M01", () => {
  const path = getRecommendedLearningPath();
  assert.deepEqual(path.slice(0, 2).map(({ id }) => id), ["m00", "m01"]);
  assert.equal(getRecommendedLearningPath({ startAt: "m01" })[0].id, "m01");
});

test("M00 and M01 use separate pages with distinct learning content", async () => {
  const [m00, m01] = getRecommendedLearningPath();
  assert.notEqual(m00.contentPath, m01.contentPath);
  const [intro, cards] = await Promise.all([
    readFile(m00.contentPath, "utf8"),
    readFile(m01.contentPath, "utf8"),
  ]);
  assert.match(intro, /Primeiros passos no Texas Hold’em/);
  assert.match(intro, /objetivo de uma mão/i);
  assert.match(intro, /não ensina como apostar/i);
  assert.match(cards, /Um baralho padrão/);
  assert.doesNotMatch(cards, /objetivo de uma mão/i);
});

test("M00 offers direct practice", () => {
  const [m00, m01] = getRecommendedLearningPath();
  assert.equal(m00.practiceTopic, "identify-category");
  assert.equal(m01.id, "m01");
});

test("M00 glossary reference is resolved and documentation lists the new path", async () => {
  const [m00] = getRecommendedLearningPath();
  const [intro, readme, learningReadme] = await Promise.all([
    readFile(m00.contentPath, "utf8"),
    readFile("README.md", "utf8"),
    readFile("src/learning/README.md", "utf8"),
  ]);
  assert.match(intro, /\[glossário\]\(glossary\.md\)/);
  assert.deepEqual(resolveInternalContentLink("glossary.md"), {
    type: "reference",
    path: "content/v1/glossary.md",
  });
  assert.match(readme, /M00–M05/);
  assert.match(learningReadme, /M00–M05/);
});
