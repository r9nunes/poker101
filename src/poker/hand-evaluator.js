import { validateCards } from "./cards.js";

export const HAND_CATEGORIES = Object.freeze([
  "high-card", "one-pair", "two-pair", "three-of-a-kind", "straight",
  "flush", "full-house", "four-of-a-kind", "straight-flush",
]);

const CATEGORY_LABELS = Object.freeze({
  "high-card": "Carta alta", "one-pair": "Um par", "two-pair": "Dois pares",
  "three-of-a-kind": "Trinca", straight: "Sequência", flush: "Flush",
  "full-house": "Full house", "four-of-a-kind": "Quadra", "straight-flush": "Straight flush",
});

/** Classify and rank exactly five distinct cards. */
export function evaluateFiveCardHand(cards) {
  validateCards(cards, { min: 5, max: 5 });
  const descending = [...cards].map(({ rank }) => rank).sort((a, b) => b - a);
  const counts = new Map();
  for (const rank of descending) counts.set(rank, (counts.get(rank) ?? 0) + 1);
  const groups = [...counts].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const flush = cards.every(({ suit }) => suit === cards[0].suit);
  const straightHigh = getStraightHigh([...counts.keys()]);

  let category;
  let tiebreak;
  if (flush && straightHigh) [category, tiebreak] = ["straight-flush", [straightHigh]];
  else if (groups[0][1] === 4) [category, tiebreak] = ["four-of-a-kind", [groups[0][0], groups[1][0]]];
  else if (groups[0][1] === 3 && groups[1][1] === 2) [category, tiebreak] = ["full-house", [groups[0][0], groups[1][0]]];
  else if (flush) [category, tiebreak] = ["flush", descending];
  else if (straightHigh) [category, tiebreak] = ["straight", [straightHigh]];
  else if (groups[0][1] === 3) [category, tiebreak] = ["three-of-a-kind", [groups[0][0], ...groups.slice(1).map(([rank]) => rank).sort((a, b) => b - a)]];
  else if (groups[0][1] === 2 && groups[1][1] === 2) {
    const pairs = groups.filter(([, count]) => count === 2).map(([rank]) => rank).sort((a, b) => b - a);
    [category, tiebreak] = ["two-pair", [...pairs, groups.find(([, count]) => count === 1)[0]]];
  } else if (groups[0][1] === 2) {
    [category, tiebreak] = ["one-pair", [groups[0][0], ...groups.slice(1).map(([rank]) => rank).sort((a, b) => b - a)]];
  } else [category, tiebreak] = ["high-card", descending];

  return Object.freeze({ category, label: CATEGORY_LABELS[category], tiebreak: Object.freeze(tiebreak), cards: Object.freeze([...cards]) });
}

/** Evaluate the strongest five-card selection from five to seven cards. */
export function evaluateBestHand(cards) {
  validateCards(cards, { min: 5, max: 7 });
  let best = null;
  for (const selection of combinations(cards, 5)) {
    const candidate = evaluateFiveCardHand(selection);
    if (!best || compareEvaluations(candidate, best) > 0) best = candidate;
  }
  return best;
}

/** Compare two five-to-seven-card sets; returns 1 if left wins, -1 if right wins, 0 for a tie. */
export function compareHands(leftCards, rightCards) {
  return compareEvaluations(evaluateBestHand(leftCards), evaluateBestHand(rightCards));
}

/** Compare already evaluated hands using category and poker kickers, never suit. */
export function compareEvaluations(left, right) {
  const categoryDifference = HAND_CATEGORIES.indexOf(left.category) - HAND_CATEGORIES.indexOf(right.category);
  if (categoryDifference !== 0) return categoryDifference;
  const length = Math.max(left.tiebreak.length, right.tiebreak.length);
  for (let index = 0; index < length; index += 1) {
    const difference = (left.tiebreak[index] ?? 0) - (right.tiebreak[index] ?? 0);
    if (difference !== 0) return Math.sign(difference);
  }
  return 0;
}

function getStraightHigh(ranks) {
  const unique = [...new Set(ranks)].sort((a, b) => b - a);
  if (unique.includes(14)) unique.push(1); // Ace is low only in A-2-3-4-5.
  for (let index = 0; index <= unique.length - 5; index += 1) {
    const window = unique.slice(index, index + 5);
    if (window[0] - window[4] === 4 && window.every((rank, i) => i === 0 || window[i - 1] - rank === 1)) return window[0];
  }
  return 0;
}

function* combinations(items, size, start = 0, chosen = []) {
  if (chosen.length === size) { yield chosen; return; }
  for (let index = start; index <= items.length - (size - chosen.length); index += 1) {
    yield* combinations(items, size, index + 1, [...chosen, items[index]]);
  }
}
