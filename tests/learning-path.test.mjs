import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getRecommendedLearningPath } from "../src/learning/index.js";
import { resolveInternalContentLink } from "../src/content/content-links.js";
import { renderMarkdown } from "../src/markdown-renderer.js";

test("M00 precedes M01 and the V1 path can still start at M01", () => {
  const path = getRecommendedLearningPath();
  assert.deepEqual(path.slice(0, 2).map(({ id }) => id), ["m00", "m01"]);
  assert.equal(getRecommendedLearningPath({ startAt: "m01" })[0].id, "m01");
});

test("V2 learning modules follow M05 in order and are directly selectable", () => {
  const path = getRecommendedLearningPath();
  assert.deepEqual(path.slice(6).map(({ id }) => id), ["m06", "m07", "m08", "m09", "m10", "m11"]);
  assert.equal(getRecommendedLearningPath({ startAt: "m08" })[0].id, "m08");
  assert.equal(getRecommendedLearningPath({ startAt: "m10" })[0].id, "m10");
  assert.equal(getRecommendedLearningPath({ startAt: "m11" })[0].id, "m11");
  assert.ok(path.slice(6).every(({ available, canStartAt }) => available && canStartAt));
});

test("M11 strategy material is available and frames recommendations with assumptions", async () => {
  const m11=getRecommendedLearningPath().at(-1);
  assert.equal(m11.practiceTopic,"strategy-decision");
  const content=await readFile(m11.contentPath,"utf8");
  assert.match(content,/não existe uma ação universalmente correta/i);
  assert.match(content,/PokerStars Learn/);
  assert.equal((renderMarkdown(content).match(/<details class="check-question">/g)??[]).length,3);
});

test("V2 quick reference resolves as an in-app reference", () => {
  assert.deepEqual(resolveInternalContentLink("quick-reference.md"), {
    type: "reference",
    path: "content/v2/quick-reference.md",
  });
});

test("V2 modules and quick reference exist and link to the glossary/reference", async () => {
  const path = getRecommendedLearningPath().filter(({ id }) => /^m(0[6-9]|10)$/.test(id));
  const documents = await Promise.all(path.map(({ contentPath }) => readFile(contentPath, "utf8")));
  const quickReference = await readFile("content/v2/quick-reference.md", "utf8");
  assert.deepEqual(documents.map((content) => content.match(/^# M(?:0[6-9]|10)/m)?.[0]), [
    "# M06", "# M07", "# M08", "# M09", "# M10",
  ]);
  for (const content of documents) {
    assert.match(content, /\[Abrir consulta rápida de No-Limit\]\(\.\.\/quick-reference\.md\)/);
    assert.match(content, /\[Consultar o glossário\]\(\.\.\/\.\.\/v1\/glossary\.md\)/);
  }
  assert.match(quickReference, /Regras 2026, v1\.1/);
  assert.match(quickReference, /PokerStars Learn/);
});

test("M10 states reproducible assumptions, exact probability examples, and verified references", async () => {
  const [content, glossary] = await Promise.all([
    readFile("content/v2/modules/m10-probabilities.md", "utf8"),
    readFile("content/v1/glossary.md", "utf8"),
  ]);
  assert.match(content, /duas mãos privadas são conhecidas/);
  assert.match(content, /ranges de mãos e equity pré-flop não são calculados/);
  assert.match(content, /360\/990 ≈ 36,36%/);
  assert.match(content, /371\/990 ≈ 37,47%/);
  assert.match(content, /50\/150 = 1\/3 ≈ 33,33%/);
  assert.match(content, /\*\*Pergunta:\*\*/);
  assert.match(content, /\*\*Resposta:\*\*/);
  assert.match(content, /pokerstars\.com\/poker\/learn\/lesson\/calculating-outs/);
  assert.match(content, /pokerstars\.com\/poker\/learn\/lesson\/pot-odds/);
  assert.match(content, /pokerstars\.com\/poker\/terms/);
  assert.match(glossary, /\| Equity \|/);
  assert.match(glossary, /\| Outs \|/);
  assert.match(glossary, /\| Pot odds \|/);
  assert.deepEqual(resolveInternalContentLink("../../v1/glossary.md"), {
    type: "reference",
    path: "content/v1/glossary.md",
  });
  const rendered = renderMarkdown(content);
  assert.equal((rendered.match(/<details class="check-question">/g) ?? []).length, 2);
  assert.equal((rendered.match(/<summary>/g) ?? []).length, 2);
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
  assert.match(readme, /M00–M11/);
  assert.match(learningReadme, /M00–M11/);
});
