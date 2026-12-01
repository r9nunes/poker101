import test from "node:test";
import assert from "node:assert/strict";
import { comparisonScenarioGroups } from "../src/ui/comparison-scenario.js";

test("comparison presentation groups the board and both players' private cards", () => {
  const scenario = {
    board: [{ rank: 2, suit: "clubs" }, { rank: 3, suit: "diamonds" }, { rank: 4, suit: "hearts" }, { rank: 9, suit: "spades" }, { rank: 12, suit: "clubs" }],
    players: {
      playerA: [{ rank: 9, suit: "diamonds" }, { rank: 9, suit: "hearts" }],
      playerB: [{ rank: 13, suit: "clubs" }, { rank: 13, suit: "diamonds" }],
    },
  };
  const groups = comparisonScenarioGroups(scenario);
  assert.deepEqual(groups.map(({ label, cards }) => [label, cards.length]), [
    ["Cartas comunitárias", 5],
    ["Cartas privadas — Jogador A", 2],
    ["Cartas privadas — Jogador B", 2],
  ]);
  assert.deepEqual(groups[1].cards, scenario.players.playerA);
  assert.deepEqual(groups[2].cards, scenario.players.playerB);
});
