import test from "node:test";
import assert from "node:assert/strict";
import { card, createDeck } from "../src/poker/cards.js";
import { applyAction, createHand, legalActions, resolveShowdown } from "../src/poker/no-limit.js";

const c = (rank, suit = "clubs") => card(rank, suit);
function deckWithout(cards) {
  const excluded = new Set(cards.map((x) => `${x.rank}:${x.suit}`));
  return createDeck().filter((x) => !excluded.has(`${x.rank}:${x.suit}`));
}

test("creates heads-up hand, posts blinds and starts action before the big blind", () => {
  const state = createHand({ players: [{ id: "button", seat: 1, stack: 100 }, { id: "bb", seat: 2, stack: 100 }], buttonSeat: 1, smallBlind: 1, bigBlind: 2 });
  assert.equal(state.nextActorId, "button");
  assert.deepEqual(state.players.map(({ id, roundBet }) => [id, roundBet]), [["button", 1], ["bb", 2]]);
  assert.deepEqual(state.players.map((p) => p.holeCards[0].rank), [2, 3]);
  assert.equal(state.pot, 3);
  assert.deepEqual(legalActions(state), ["fold", "call", "raise", "all-in"]);
});

test("advances through streets in deterministic order without mutating prior states", () => {
  const initial = createHand({ players: [{ id: "a", seat: 1, stack: 100 }, { id: "b", seat: 2, stack: 100 }], buttonSeat: 1, smallBlind: 1, bigBlind: 2 });
  const called = applyAction(initial, "a", "call");
  assert.deepEqual(called, applyAction(initial, "a", "call"));
  const flop = applyAction(called, "b", "check");
  assert.equal(initial.street, "preflop");
  assert.equal(called.street, "preflop");
  assert.equal(flop.street, "flop");
  assert.equal(flop.nextActorId, "b");
  assert.equal(flop.board.length, 3);
  assert.equal(applyAction(flop, "b", "check").street, "flop");
});

test("rejects illegal actions without changing the input and enforces the minimum raise", () => {
  const state = createHand({ players: [{ id: "a", seat: 1, stack: 100 }, { id: "b", seat: 2, stack: 100 }], buttonSeat: 1, smallBlind: 1, bigBlind: 2 });
  const before = JSON.stringify(state);
  assert.throws(() => applyAction(state, "a", "check"), /Cannot check/);
  assert.throws(() => applyAction(state, "a", "raise", { toAmount: 3 }), /below the minimum/);
  assert.equal(JSON.stringify(state), before);
});

test("supports short all-in calls and resolves a tied showdown with no suit tiebreak", () => {
  const holes = [c(14, "spades"), c(13, "spades"), c(14, "hearts"), c(13, "hearts")];
  const board = [c(2), c(3), c(4), c(5), c(6)];
  const rest = deckWithout([...holes, ...board]);
  const state = createHand({ players: [{ id: "a", seat: 1, stack: 20, holeCards: holes.slice(0, 2) }, { id: "b", seat: 2, stack: 20, holeCards: holes.slice(2) }], buttonSeat: 1, smallBlind: 1, bigBlind: 2, deck: [...board, ...rest] });
  const allIn = applyAction(state, "a", "all-in");
  const showdown = applyAction(allIn, "b", "call");
  assert.equal(showdown.status, "showdown");
  assert.equal(showdown.board.length, 5);
  const result = resolveShowdown(showdown);
  assert.deepEqual(result.winners, ["a", "b"]);
  assert.deepEqual(result.payouts, { a: 20, b: 20 });
});

test("marks side-pot-required states unsupported instead of settling one pot", () => {
  const holes = [c(14, "spades"), c(13, "spades"), c(14, "hearts"), c(13, "hearts"), c(12, "diamonds"), c(11, "diamonds")];
  const state = createHand({ players: [{ id: "button", seat: 0, stack: 100 }, { id: "sb", seat: 1, stack: 50 }, { id: "bb", seat: 2, stack: 100 }].map((p, i) => ({ ...p, holeCards: holes.slice(i * 2, i * 2 + 2) })), buttonSeat: 0, smallBlind: 1, bigBlind: 2, deck: deckWithout(holes) });
  const a = applyAction(state, "button", "call");
  const b = applyAction(a, "sb", "all-in");
  const d = applyAction(b, "bb", "all-in");
  const unsupported = applyAction(d, "button", "call");
  assert.equal(unsupported.status, "unsupported");
  assert.deepEqual(resolveShowdown(unsupported), { type: "unsupported", reason: "side-pot-required" });
});

test("validates duplicate physical cards and invalid player counts", () => {
  assert.throws(() => createHand({ players: [{ id: 1, seat: 1, stack: 10 }, { id: 2, seat: 2, stack: 10 }], buttonSeat: 1, smallBlind: 1, bigBlind: 2, deck: [c(2), c(2), ...createDeck().slice(2)] }), /same physical card/);
  assert.throws(() => createHand({ players: [{ id: "a", seat: 1, stack: 10, holeCards: [c(2), c(3)] }, { id: "b", seat: 2, stack: 10, holeCards: [c(4), c(5)] }], buttonSeat: 1, smallBlind: 1, bigBlind: 2, deck: [] }), /complete 52-card deck/);
  assert.throws(() => createHand({ players: [{ id: 1, seat: 1, stack: 10 }], buttonSeat: 1, smallBlind: 1, bigBlind: 2 }), /2 to 10/);
});

test("uses the first seat left of the button preflop in a multiway hand", () => {
  const state = createHand({ players: [{ id: "button", seat: 0, stack: 100 }, { id: "sb", seat: 1, stack: 100 }, { id: "bb", seat: 2, stack: 100 }], buttonSeat: 0, smallBlind: 1, bigBlind: 2 });
  assert.equal(state.nextActorId, "button");
  const afterButton = applyAction(state, "button", "call");
  assert.equal(afterButton.nextActorId, "sb");
});

test("splits an odd chip to the first tied seat left of the button", () => {
  const holes = [c(14, "spades"), c(13, "spades"), c(14, "hearts"), c(13, "hearts"), c(12, "diamonds"), c(11, "diamonds")];
  const board = [c(2), c(3), c(4), c(5), c(6)];
  const state = createHand({ players: [{ id: "button", seat: 0, stack: 20, holeCards: holes.slice(0, 2) }, { id: "sb", seat: 1, stack: 20, holeCards: holes.slice(2, 4) }, { id: "bb", seat: 2, stack: 20, holeCards: holes.slice(4) }], buttonSeat: 0, smallBlind: 1, bigBlind: 2, deck: [...board, ...deckWithout([...holes, ...board])] });
  let current = applyAction(state, "button", "call");
  current = applyAction(current, "sb", "fold");
  current = applyAction(current, "bb", "check");
  while (current.status === "betting") current = applyAction(current, current.nextActorId, "check");
  const showdown = current;
  const result = resolveShowdown(showdown);
  assert.equal(result.pot, 5);
  assert.deepEqual(result.payouts, { button: 2, bb: 3 });
});

test("rejects malformed stacks and duplicate ids before creating a hand", () => {
  assert.throws(() => createHand({ players: [{ id: 1, seat: 1, stack: 0 }, { id: 2, seat: 2, stack: 10 }], buttonSeat: 1, smallBlind: 1, bigBlind: 2 }), /positive integer stacks/);
  assert.throws(() => createHand({ players: [{ id: 1, seat: 1, stack: 10 }, { id: 1, seat: 2, stack: 10 }], buttonSeat: 1, smallBlind: 1, bigBlind: 2 }), /unique string\/number ids/);
  assert.throws(() => createHand({ players: [{ id: 1, seat: 1, stack: 10 }, { id: 2, seat: 1, stack: 10 }], buttonSeat: 1, smallBlind: 1, bigBlind: 2 }), /unique string\/number ids and seats/);
});

test("limits short stacks to the all-in option when they cannot make a full raise", () => {
  const state = createHand({ players: [{ id: "short", seat: 1, stack: 25 }, { id: "deep", seat: 2, stack: 200 }], buttonSeat: 1, smallBlind: 10, bigBlind: 20 });
  assert.deepEqual(legalActions(state), ["fold", "call", "all-in"]);
});

test("supports ten players and freezes nested result data", () => {
  const players = Array.from({ length: 10 }, (_, seat) => ({ id: `p${seat}`, seat, stack: 100 }));
  const state = createHand({ players, buttonSeat: 4, smallBlind: 1, bigBlind: 2 });
  assert.equal(state.players.length, 10);
  assert.equal(new Set(state.players.flatMap((p) => p.holeCards).map((x) => `${x.rank}:${x.suit}`)).size, 20);
  let current = state;
  while (current.status === "betting") current = applyAction(current, current.nextActorId, "fold");
  assert.equal(current.status, "complete");
  assert.equal(Object.isFrozen(current.result.winners), true);
  assert.throws(() => current.result.winners.push("intruder"), TypeError);
});

test("does not allow an unmatched all-in raise when every opponent is folded or all-in", () => {
  const state = createHand({ players: [{ id: "button", seat: 0, stack: 100 }, { id: "sb", seat: 1, stack: 50 }, { id: "bb", seat: 2, stack: 100 }], buttonSeat: 0, smallBlind: 1, bigBlind: 2 });
  let current = applyAction(state, "button", "call");
  current = applyAction(current, "sb", "all-in");
  current = applyAction(current, "bb", "fold");
  assert.deepEqual(legalActions(current), ["fold", "call"]);
  assert.throws(() => applyAction(current, "button", "all-in"), /No other active player/);
});

test("does not reopen raising after a short all-in raise", () => {
  const state = createHand({ players: [{ id: "button", seat: 0, stack: 100 }, { id: "sb", seat: 1, stack: 100 }, { id: "bb", seat: 2, stack: 100 }, { id: "first", seat: 3, stack: 7 }], buttonSeat: 0, smallBlind: 1, bigBlind: 2 });
  let current = applyAction(state, "first", "call");
  current = applyAction(current, "button", "call");
  current = applyAction(current, "sb", "call");
  current = applyAction(current, "bb", "check");
  current = applyAction(current, "sb", "check");
  current = applyAction(current, "bb", "check");
  current = applyAction(current, "first", "check");
  current = applyAction(current, "button", "bet", { toAmount: 4 });
  current = applyAction(current, "sb", "call");
  current = applyAction(current, "bb", "call");
  current = applyAction(current, "first", "all-in");
  assert.equal(current.currentBet, 5);
  assert.equal(current.nextActorId, "button");
  assert.deepEqual(legalActions(current), ["fold", "call"]);
  assert.throws(() => applyAction(current, "button", "raise", { toAmount: 7 }), /did not reopen/);
});

test("reopens raising after cumulative short all-ins reach a full raise", () => {
  const state = createHand({ players: [{ id: "button", seat: 0, stack: 100 }, { id: "sb", seat: 1, stack: 100 }, { id: "bb", seat: 2, stack: 8 }, { id: "first", seat: 3, stack: 10 }], buttonSeat: 0, smallBlind: 1, bigBlind: 2 });
  let current = applyAction(state, "first", "call");
  current = applyAction(current, "button", "call");
  current = applyAction(current, "sb", "call");
  current = applyAction(current, "bb", "check");
  current = applyAction(current, "sb", "check");
  current = applyAction(current, "bb", "check");
  current = applyAction(current, "first", "check");
  current = applyAction(current, "button", "bet", { toAmount: 4 });
  current = applyAction(current, "sb", "call");
  current = applyAction(current, "bb", "all-in");
  current = applyAction(current, "first", "all-in");
  assert.equal(current.currentBet, 8);
  assert.equal(current.nextActorId, "button");
  assert.ok(legalActions(current).includes("raise"));
  assert.doesNotThrow(() => applyAction(current, "button", "raise", { toAmount: 12 }));
});

test("returns an unmatched blind when the other players fold", () => {
  const state = createHand({ players: [{ id: "button", seat: 0, stack: 100 }, { id: "sb", seat: 1, stack: 100 }, { id: "bb", seat: 2, stack: 100 }], buttonSeat: 0, smallBlind: 1, bigBlind: 2 });
  const afterButton = applyAction(state, "button", "fold");
  const complete = applyAction(afterButton, "sb", "fold");
  assert.equal(complete.status, "complete");
  assert.equal(complete.result.pot, 2);
  assert.deepEqual(complete.result.payouts, { bb: 2 });
  assert.equal(complete.players.find((p) => p.id === "bb").stack, 99);
});
