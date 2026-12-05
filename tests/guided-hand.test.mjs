import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { card, createDeck } from "../src/poker/cards.js";
import { evaluateBestHand } from "../src/poker/hand-evaluator.js";
import { actGuidedHand, createGuidedHand, getGuidedHandView } from "../src/simulation/guided-hand.js";

const fixedDeck = createDeck();

test("starts heads-up on the button with blinds and hides opponent cards", () => {
  const hand = createGuidedHand({ deck: fixedDeck });
  const view = getGuidedHandView(hand);
  assert.equal(hand.state.nextActorId, "learner");
  assert.equal(hand.state.players[0].roundBet, 1);
  assert.equal(hand.state.players[1].roundBet, 2);
  assert.equal(view.pot, 3);
  assert.equal(view.players[0].holeCards.length, 2);
  assert.equal(view.players[1].holeCards, null);
});

test("call advances the passive opponent and reaches flop without mutating prior session", () => {
  const hand = createGuidedHand({ deck: fixedDeck });
  const next = actGuidedHand(hand, "call");
  const view = getGuidedHandView(next);
  assert.equal(hand.state.street, "preflop");
  assert.equal(next.state.street, "flop");
  assert.equal(next.state.nextActorId, "learner");
  assert.equal(view.board.length, 3);
  assert.deepEqual(next.history.map(({ action }) => action), ["call", "check", "check"]);
});

test("fold ends as uncontested and ends the opponent-card concealment", () => {
  const hand = createGuidedHand({ deck: fixedDeck });
  const next = actGuidedHand(hand, "fold");
  const view = getGuidedHandView(next);
  assert.equal(view.status, "complete");
  assert.equal(view.result.type, "uncontested");
  assert.deepEqual(view.result.winners, ["practice-opponent"]);
  assert.equal(view.players[1].holeCards.length, 2);
});

test("applies a legal raise and opponent calls to progress", () => {
  const hand = createGuidedHand({ deck: fixedDeck });
  const next = actGuidedHand(hand, "raise", { toAmount: 6 });
  assert.equal(next.state.street, "flop");
  assert.equal(next.state.players.find(({ id }) => id === "learner").roundBet, 0);
  assert.equal(next.history[0].action, "raise");
  assert.match(next.history[0].explanation, /aumentou para 6/);
});

test("all-in call runs out the board and resolves a showdown", () => {
  const hand = createGuidedHand({ deck: fixedDeck });
  const next = actGuidedHand(hand, "all-in");
  const view = getGuidedHandView(next);
  assert.equal(view.status, "showdown");
  assert.equal(view.street, "river");
  assert.equal(view.board.length, 5);
  assert.equal(view.players[1].holeCards.length, 2);
  assert.ok(["learner", "practice-opponent"].includes(view.result.winners[0]));
  assert.equal(view.result.evaluations.length, 2);
  for (const { id, evaluation } of view.result.evaluations) {
    const player = next.state.players.find(({ id: playerId }) => playerId === id);
    assert.equal(evaluation.category, evaluateBestHand([...player.holeCards, ...next.state.board]).category);
  }
});

test("reports a split when the board makes both players share the best hand", () => {
  const firstCards = [card(14, "spades"), card(14, "hearts"), card(13, "spades"), card(13, "hearts"), card(2, "clubs"), card(2, "diamonds"), card(3, "clubs"), card(4, "diamonds"), card(5, "hearts"), card(6, "spades")];
  const excluded = new Set(firstCards.map(({ rank, suit }) => `${rank}:${suit}`));
  const deck = [...firstCards, ...createDeck().filter(({ rank, suit }) => !excluded.has(`${rank}:${suit}`))];
  const next = actGuidedHand(createGuidedHand({ deck }), "all-in");
  const result = getGuidedHandView(next).result;
  assert.equal(result.type, "showdown");
  assert.equal(result.winners.length, 2);
  assert.equal(result.payouts.learner, 100);
  assert.equal(result.payouts["practice-opponent"], 100);
  assert.equal(result.evaluations[0].evaluation.category, result.evaluations[1].evaluation.category);
});

test("rejects illegal actions and malformed raises without changing the input", () => {
  const hand = createGuidedHand({ deck: fixedDeck });
  const before = JSON.stringify(hand.state);
  assert.throws(() => actGuidedHand(hand, "check"), /not legal/);
  assert.throws(() => actGuidedHand(hand, "raise", { toAmount: 3 }));
  assert.equal(JSON.stringify(hand.state), before);
});

test("view does not expose the undealt deck", () => {
  const view = getGuidedHandView(createGuidedHand({ deck: fixedDeck }));
  assert.equal(Object.hasOwn(view, "deck"), false);
  assert.equal(Object.hasOwn(view.players[1], "holeCards") && view.players[1].holeCards !== null, false);
});

test("simulation markup provides keyboard buttons, live status labels and narrow-screen styles", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const css = await readFile(new URL("../src/app.css", import.meta.url), "utf8");
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");
  assert.match(html, /data-view-button="simulate"/);
  assert.match(html, /id="simulation-status"[^>]*role="status"[^>]*aria-live="polite"/);
  assert.match(html, /id="simulation-feedback"[^>]*role="status"[^>]*aria-live="polite"/);
  assert.match(html, /id="new-guided-hand"[^>]*type="button"/);
  assert.match(app, /type = "button"/);
  assert.match(app, /Combinação: \$\{CATEGORY_LABELS\[evaluation\.category\]\}/);
  assert.match(app, /Sua combinação: \$\{evaluations\.learner\}/);
  assert.match(app, /setAttribute\("aria-label", `\$\{action === "bet"/);
  assert.match(css, /@media \(max-width: 390px\)/);
  assert.match(css, /\.simulation-players\s*\{\s*grid-template-columns: minmax\(0, 1fr\)/);
});

