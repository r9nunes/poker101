import test from "node:test";
import assert from "node:assert/strict";
import { card } from "../src/poker/cards.js";
import { calculateDrawOdds, calculateEquity, calculateOuts, calculatePotOdds } from "../src/poker/probabilities.js";

const c = (rank, suit) => card(rank, suit);

test("finds nine turn outs that beat a known pair and reports ties separately", () => {
  const playerCards = [c(13, "spades"), c(12, "spades")];
  const opponentCards = [c(14, "hearts"), c(14, "diamonds")];
  const board = [c(2, "spades"), c(7, "spades"), c(9, "diamonds")];
  const result = calculateOuts({ playerCards, opponentCards, board });
  assert.equal(result.street, "flop");
  assert.equal(result.cardsToCome, 2);
  assert.equal(result.unseenCardCount, 45);
  assert.equal(result.outCards.length, 9);
  assert.ok(result.outCards.every(({ suit }) => suit === "spades"));
  assert.equal(result.tieCards.length, 0);
});

test("does not label cards that merely preserve a current lead as outs", () => {
  const result = calculateOuts({
    playerCards: [c(14, "spades"), c(14, "hearts")],
    opponentCards: [c(13, "spades"), c(13, "hearts")],
    board: [c(2, "clubs"), c(7, "diamonds"), c(9, "hearts")],
  });
  assert.equal(result.currentStanding, "ahead");
  assert.equal(result.outCards.length, 0);
  assert.equal(result.tieCards.length, 0);
});

test("calculates exact one- and two-card odds for a fixed out set", () => {
  const knownCards = [c(13, "spades"), c(12, "spades"), c(14, "hearts"), c(14, "diamonds"), c(2, "spades"), c(7, "spades"), c(9, "diamonds")];
  const outCards = [3, 4, 5, 6, 8, 9, 10, 11, 14].map((rank) => c(rank, "spades"));
  const turn = calculateDrawOdds({ outCards, knownCards, cardsToCome: 1 });
  const river = calculateDrawOdds({ outCards, knownCards, cardsToCome: 2 });
  assert.equal(turn.hitRunouts, 9);
  assert.equal(turn.totalRunouts, 45);
  assert.equal(turn.probability, 0.2);
  assert.equal(river.hitRunouts, 360);
  assert.equal(river.totalRunouts, 990);
  assert.equal(river.probability, 4 / 11);
  assert.match(river.assumption, /fixo/);
});

test("calculates call break-even equity from current pot and call", () => {
  const odds = calculatePotOdds({ callAmount: 50, pot: 100 });
  assert.equal(odds.potAfterCall, 150);
  assert.equal(odds.breakEvenEquity, 1 / 3);
  assert.equal(odds.potToCallRatio, 2);
  assert.throws(() => calculatePotOdds({ callAmount: 0, pot: 100 }));
  assert.throws(() => calculatePotOdds({ callAmount: 20, pot: -1 }));
});

test("enumerates all known-hand river outcomes and counts ties as half a share", () => {
  const playerCards = [c(2, "clubs"), c(3, "clubs")];
  const opponentCards = [c(4, "diamonds"), c(5, "diamonds")];
  const board = [c(14, "spades"), c(13, "spades"), c(12, "spades"), c(11, "spades"), c(10, "spades")];
  const result = calculateEquity({ playerCards, opponentCards, board });
  assert.equal(result.wins, 0);
  assert.equal(result.ties, 1);
  assert.equal(result.losses, 0);
  assert.equal(result.totalRunouts, 1);
  assert.equal(result.equity, 0.5);
  assert.equal(result.equityShareUnits, 1);
});

test("enumerates all 44 possible rivers for a turn board", () => {
  const result = calculateEquity({
    playerCards: [c(14, "spades"), c(13, "hearts")],
    opponentCards: [c(12, "clubs"), c(11, "clubs")],
    board: [c(2, "spades"), c(3, "diamonds"), c(4, "hearts"), c(5, "clubs")],
  });
  assert.equal(result.cardsToCome, 1);
  assert.equal(result.unseenCardCount, 44);
  assert.equal(result.totalRunouts, 44);
  assert.equal(result.wins + result.ties + result.losses, 44);
  assert.equal(calculateEquity({
    playerCards: [c(14, "spades"), c(13, "hearts")],
    opponentCards: [c(12, "clubs"), c(11, "clubs")],
    board: [c(2, "spades"), c(3, "diamonds"), c(4, "hearts"), c(5, "clubs")],
  }).equity, result.equity);
});

test("enumerates flop-to-river equity for the published flush-draw example", () => {
  const result = calculateEquity({
    playerCards: [c(13, "spades"), c(12, "spades")],
    opponentCards: [c(14, "hearts"), c(14, "diamonds")],
    board: [c(2, "spades"), c(7, "spades"), c(9, "diamonds")],
  });
  assert.equal(result.totalRunouts, 990);
  assert.equal(result.wins, 371);
  assert.equal(result.ties, 0);
  assert.equal(result.losses, 619);
  assert.equal(result.equity, 371 / 990);
});

test("rejects duplicate, incomplete, or impossible known-card inputs", () => {
  assert.throws(() => calculateOuts({ playerCards: [c(14, "spades"), c(13, "spades")], opponentCards: [c(14, "spades"), c(2, "hearts")], board: [c(3, "clubs"), c(4, "diamonds"), c(5, "hearts")] }));
  assert.throws(() => calculateOuts({ playerCards: [c(14, "spades"), c(13, "spades")], opponentCards: [c(12, "hearts"), c(11, "hearts")], board: [c(3, "clubs"), c(4, "diamonds")] }));
  assert.throws(() => calculateDrawOdds({ outCards: [c(2, "clubs"), c(2, "clubs")], knownCards: [c(3, "clubs")], cardsToCome: 1 }));
  assert.throws(() => calculateDrawOdds({ outCards: [c(3, "clubs")], knownCards: [c(3, "clubs")], cardsToCome: 1 }));
  assert.throws(() => calculateEquity({ playerCards: [c(14, "spades")], opponentCards: [c(12, "clubs"), c(11, "clubs")], board: [] }));
  assert.throws(() => calculateEquity({ playerCards: [c(14, "spades"), c(13, "spades")], opponentCards: [c(12, "clubs"), c(11, "clubs")], board: [] }));
  assert.throws(() => calculateEquity({ playerCards: [c(14, "spades"), c(13, "spades")], opponentCards: [c(12, "clubs"), c(11, "clubs")], board: [c(2, "clubs"), c(3, "diamonds")] }));
});

