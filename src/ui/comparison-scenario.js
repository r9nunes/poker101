export function comparisonScenarioGroups(scenario) {
  return [
    { label: "Cartas comunitárias", cards: scenario.board },
    { label: "Cartas privadas — Jogador A", cards: scenario.players.playerA },
    { label: "Cartas privadas — Jogador B", cards: scenario.players.playerB },
  ];
}
