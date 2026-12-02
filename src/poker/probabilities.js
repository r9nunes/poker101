import { createDeck, validateCards } from "./cards.js";
import { compareEvaluations, evaluateBestHand } from "./hand-evaluator.js";

/** Find next-card winning outs against one fully known opponent hand. Ties are reported separately. */
export function calculateOuts({ playerCards, opponentCards, board }) {
  const known = validateScenario(playerCards, opponentCards, board, { boardMin: 3, boardMax: 4 });
  const unseen = remainingCards(known);
  const currentPlayer = evaluateBestHand([...playerCards, ...board]);
  const currentOpponent = evaluateBestHand([...opponentCards, ...board]);
  const currentComparison = compareEvaluations(currentPlayer, currentOpponent);
  const outCards = [];
  const tieCards = [];
  for (const candidate of unseen) {
    const nextBoard = [...board, candidate];
    const comparison = compareEvaluations(
      evaluateBestHand([...playerCards, ...nextBoard]),
      evaluateBestHand([...opponentCards, ...nextBoard]),
    );
    if (currentComparison <= 0 && comparison > 0) outCards.push(candidate);
    else if (currentComparison < 0 && comparison === 0) tieCards.push(candidate);
  }
  return Object.freeze({
    outCards: freezeCards(outCards),
    tieCards: freezeCards(tieCards),
    currentPlayerCategory: currentPlayer.category,
    currentOpponentCategory: currentOpponent.category,
    currentStanding: currentComparison > 0 ? "ahead" : currentComparison < 0 ? "behind" : "tied",
    street: board.length === 3 ? "flop" : "turn",
    cardsToCome: 5 - board.length,
    knownCardCount: known.length,
    unseenCardCount: unseen.length,
    definition: "Outs são cartas que, se forem a próxima carta comunitária, deixam sua melhor mão estritamente à frente da mão conhecida do oponente; cartas que empatam são listadas separadamente.",
  });
}

/** Exact probability of drawing one or more cards from a fixed out set in one or two draws. */
export function calculateDrawOdds({ outCards, knownCards, cardsToCome }) {
  validateCards(knownCards, { min: 1, max: 52 });
  validateCards(outCards, { min: 0, max: 52 });
  if (!Number.isInteger(cardsToCome) || cardsToCome < 1 || cardsToCome > 2) {
    throw new RangeError("cardsToCome must be 1 or 2.");
  }
  const knownKeys = new Set(knownCards.map(cardKey));
  if (outCards.some((card) => knownKeys.has(cardKey(card)))) {
    throw new RangeError("An out cannot already be a known card.");
  }
  const unseenCardCount = 52 - knownCards.length;
  if (cardsToCome > unseenCardCount || outCards.length > unseenCardCount) {
    throw new RangeError("The draw count or out count exceeds the unseen cards.");
  }
  const misses = unseenCardCount - outCards.length;
  const totalRunouts = choose(unseenCardCount, cardsToCome);
  const missRunouts = cardsToCome > misses ? 0 : choose(misses, cardsToCome);
  const hitRunouts = totalRunouts - missRunouts;
  return Object.freeze({
    outs: outCards.length,
    cardsToCome,
    knownCardCount: knownCards.length,
    unseenCardCount,
    hitRunouts,
    totalRunouts,
    probability: totalRunouts === 0 ? 0 : hitRunouts / totalRunouts,
    assumption: "O conjunto de outs é fixo durante os draws; mudanças de outs causadas por cartas intermediárias não são modeladas.",
  });
}

/** Break-even equity for a call, where pot is the amount already in the pot before the call. */
export function calculatePotOdds({ callAmount, pot }) {
  if (!Number.isInteger(callAmount) || callAmount <= 0) throw new RangeError("callAmount must be a positive integer.");
  if (!Number.isInteger(pot) || pot < 0) throw new RangeError("pot must be a non-negative integer.");
  const finalPot = pot + callAmount;
  return Object.freeze({
    callAmount,
    potBeforeCall: pot,
    potAfterCall: finalPot,
    breakEvenEquity: callAmount / finalPot,
    potToCallRatio: pot / callAmount,
    definition: "Equity de equilíbrio = valor a pagar ÷ (pote atual + valor a pagar), assumindo vitória ou derrota sem empate; não inclui rake nem apostas futuras.",
  });
}

/** Enumerate every flop-to-river community-card runout against a known opponent hand. */
export function calculateEquity({ playerCards, opponentCards, board }) {
  const known = validateScenario(playerCards, opponentCards, board, { boardMin: 3, boardMax: 5 });
  const unseen = remainingCards(known);
  const cardsNeeded = 5 - board.length;
  let wins = 0;
  let ties = 0;
  let losses = 0;
  for (const runout of combinations(unseen, cardsNeeded)) {
    const finalBoard = [...board, ...runout];
    const result = compareEvaluations(
      evaluateBestHand([...playerCards, ...finalBoard]),
      evaluateBestHand([...opponentCards, ...finalBoard]),
    );
    if (result > 0) wins += 1;
    else if (result === 0) ties += 1;
    else losses += 1;
  }
  const totalRunouts = wins + ties + losses;
  return Object.freeze({
    wins,
    ties,
    losses,
    totalRunouts,
    equityShareUnits: wins * 2 + ties,
    equityShareDenominator: totalRunouts * 2,
    equity: totalRunouts === 0 ? 0 : (wins + ties / 2) / totalRunouts,
    knownCardCount: known.length,
    unseenCardCount: unseen.length,
    cardsToCome: cardsNeeded,
    method: "Enumeração exata de todos os runouts comunitários sem reposição; empate vale metade do pote.",
  });
}

function validateScenario(playerCards, opponentCards, board, { boardMin, boardMax }) {
  validateCards(playerCards, { min: 2, max: 2 });
  validateCards(opponentCards, { min: 2, max: 2 });
  validateCards(board, { min: boardMin, max: boardMax });
  const known = [...playerCards, ...opponentCards, ...board];
  validateCards(known, { min: 4 + boardMin, max: 4 + boardMax });
  return known;
}

function remainingCards(known) {
  const knownKeys = new Set(known.map(cardKey));
  return createDeck().filter((card) => !knownKeys.has(cardKey(card)));
}

function* combinations(cards, size, start = 0, chosen = []) {
  if (chosen.length === size) { yield chosen; return; }
  for (let index = start; index <= cards.length - (size - chosen.length); index += 1) {
    yield* combinations(cards, size, index + 1, [...chosen, cards[index]]);
  }
}

function choose(n, k) {
  if (k < 0 || k > n) return 0;
  let result = 1;
  for (let index = 1; index <= Math.min(k, n - k); index += 1) result = result * (n - index + 1) / index;
  return Math.round(result);
}

function cardKey({ rank, suit }) { return `${rank}:${suit}`; }
function freezeCards(cards) { return Object.freeze(cards.map((card) => Object.freeze({ ...card }))); }
