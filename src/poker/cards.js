/** Standard playing-card domain types for the poker engine. */
export const SUITS = Object.freeze(["clubs", "diamonds", "hearts", "spades"]);
export const RANKS = Object.freeze(Array.from({ length: 13 }, (_, index) => index + 2));

const SUIT_SET = new Set(SUITS);

/** Create a card. Ranks are numeric: 2–10, jack=11, queen=12, king=13, ace=14. */
export function card(rank, suit) {
  const value = typeof rank === "string" ? rankFromName(rank) : rank;
  if (!Number.isInteger(value) || value < 2 || value > 14) {
    throw new RangeError("Card rank must be an integer from 2 through 14.");
  }
  if (!SUIT_SET.has(suit)) {
    throw new RangeError(`Unknown suit: ${suit}`);
  }
  return Object.freeze({ rank: value, suit });
}

/** Return a fresh standard 52-card deck. */
export function createDeck() {
  return SUITS.flatMap((suit) => RANKS.map((rank) => card(rank, suit)));
}

/** Validate a collection of cards and reject duplicate physical cards. */
export function validateCards(cards, { min = 1, max = 52 } = {}) {
  if (!Array.isArray(cards) || cards.length < min || cards.length > max) {
    throw new RangeError(`Expected between ${min} and ${max} cards.`);
  }
  const seen = new Set();
  for (const item of cards) {
    if (!item || !Number.isInteger(item.rank) || item.rank < 2 || item.rank > 14 || !SUIT_SET.has(item.suit)) {
      throw new TypeError("Each card must have a rank from 2 through 14 and a standard suit.");
    }
    const key = `${item.rank}:${item.suit}`;
    if (seen.has(key)) throw new RangeError("A hand cannot contain the same physical card more than once.");
    seen.add(key);
  }
  return cards;
}

export function rankFromName(value) {
  const normalized = String(value).trim().toLowerCase();
  const names = { jack: 11, j: 11, queen: 12, q: 12, king: 13, k: 13, ace: 14, a: 14 };
  if (Object.hasOwn(names, normalized)) return names[normalized];
  const numeric = Number(normalized);
  if (Number.isInteger(numeric) && numeric >= 2 && numeric <= 10) return numeric;
  throw new RangeError(`Unknown card rank: ${value}`);
}

export function rankName(rank) {
  return ({ 11: "jack", 12: "queen", 13: "king", 14: "ace" })[rank] ?? String(rank);
}
