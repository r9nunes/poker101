import { card, validateCards } from "../poker/cards.js";
import { applyAction, createHand, legalActions } from "../poker/no-limit.js";
import { calculatePotOdds } from "../poker/probabilities.js";
import {
  HAND_CATEGORIES,
  compareEvaluations,
  compareHands,
  evaluateBestHand,
  evaluateFiveCardHand,
} from "../poker/hand-evaluator.js";

export const EXERCISE_DIFFICULTIES = Object.freeze(["beginner", "intermediate", "advanced"]);

const CATEGORY_LABELS = Object.freeze({
  "high-card": "carta alta",
  "one-pair": "um par",
  "two-pair": "dois pares",
  "three-of-a-kind": "trinca",
  straight: "sequência",
  flush: "flush",
  "full-house": "trinca e par (full house)",
  "four-of-a-kind": "quadra",
  "straight-flush": "sequência do mesmo naipe (straight flush)",
});

const TOPIC_DEFINITIONS = Object.freeze([
  Object.freeze({ id: "identify-category", label: "Identificar categoria", difficulties: EXERCISE_DIFFICULTIES }),
  Object.freeze({ id: "order-categories", label: "Ordenar categorias", difficulties: EXERCISE_DIFFICULTIES }),
  Object.freeze({ id: "compare-hands", label: "Comparar mãos", difficulties: EXERCISE_DIFFICULTIES }),
  Object.freeze({ id: "best-five", label: "Escolher as melhores cinco cartas", difficulties: EXERCISE_DIFFICULTIES }),
  Object.freeze({ id: "strategy-decision", label: "Decisões pré-flop", difficulties: EXERCISE_DIFFICULTIES }),
  Object.freeze({ id: "probabilities", label: "Probabilidades e pot odds", difficulties: EXERCISE_DIFFICULTIES }),
]);

export const CATEGORIES_BY_DIFFICULTY = Object.freeze({
  beginner: Object.freeze(["high-card", "one-pair", "two-pair"]),
  intermediate: Object.freeze(["three-of-a-kind", "straight", "flush"]),
  advanced: Object.freeze(["full-house", "four-of-a-kind", "straight-flush"]),
});

const COMPARISON_SCENARIOS = Object.freeze({
  beginner: Object.freeze([
    Object.freeze({
      board: [[2, "clubs"], [3, "diamonds"], [4, "hearts"], [9, "spades"], [12, "clubs"]],
      playerA: [[9, "diamonds"], [9, "hearts"]],
      playerB: [[13, "clubs"], [13, "diamonds"]],
    }),
    Object.freeze({
      board: [[2, "clubs"], [5, "diamonds"], [8, "hearts"], [10, "spades"], [12, "clubs"]],
      playerA: [[14, "clubs"], [14, "diamonds"]],
      playerB: [[8, "diamonds"], [8, "spades"]],
    }),
  ]),
  intermediate: Object.freeze([
    Object.freeze({
      board: [[2, "clubs"], [4, "diamonds"], [7, "hearts"], [9, "spades"], [11, "clubs"]],
      playerA: [[13, "clubs"], [12, "diamonds"]],
      playerB: [[13, "diamonds"], [10, "hearts"]],
    }),
    Object.freeze({
      board: [[2, "clubs"], [4, "diamonds"], [7, "hearts"], [9, "spades"], [11, "clubs"]],
      playerA: [[14, "clubs"], [12, "diamonds"]],
      playerB: [[14, "diamonds"], [10, "hearts"]],
    }),
  ]),
  advanced: Object.freeze([
    Object.freeze({
      board: [[14, "spades"], [13, "spades"], [12, "spades"], [11, "spades"], [10, "spades"]],
      playerA: [[2, "clubs"], [3, "diamonds"]],
      playerB: [[4, "hearts"], [5, "clubs"]],
    }),
    Object.freeze({
      board: [[9, "clubs"], [8, "clubs"], [7, "clubs"], [6, "clubs"], [5, "clubs"]],
      playerA: [[14, "hearts"], [13, "diamonds"]],
      playerB: [[12, "hearts"], [11, "diamonds"]],
    }),
  ]),
});

const BEST_FIVE_SCENARIOS = Object.freeze({
  beginner: Object.freeze([
    [[9, "clubs"], [9, "diamonds"], [14, "hearts"], [6, "spades"], [2, "clubs"], [3, "diamonds"]],
    [[8, "clubs"], [8, "diamonds"], [14, "hearts"], [11, "spades"], [3, "clubs"], [2, "diamonds"]],
  ]),
  intermediate: Object.freeze([
    [[14, "clubs"], [14, "diamonds"], [13, "hearts"], [13, "spades"], [12, "clubs"], [7, "diamonds"], [2, "hearts"]],
    [[14, "hearts"], [2, "clubs"], [3, "diamonds"], [4, "hearts"], [5, "spades"], [9, "clubs"], [13, "diamonds"]],
  ]),
  advanced: Object.freeze([
    [[14, "clubs"], [14, "diamonds"], [14, "hearts"], [13, "clubs"], [13, "diamonds"], [13, "hearts"], [2, "spades"]],
    [[8, "clubs"], [8, "diamonds"], [8, "hearts"], [8, "spades"], [14, "clubs"], [13, "diamonds"], [2, "hearts"]],
  ]),
});

/** Return the topics and difficulty bands supported by the V1 generator. */
export function getExerciseOptions() {
  return TOPIC_DEFINITIONS;
}

/**
 * Generate one topic-targeted practice occurrence.
 * The optional random function is injectable for deterministic verification;
 * no seed or generator state is needed to replay the returned occurrence.
 */
export function generateExercise({ topic, difficulty, category, random = Math.random } = {}) {
  const definition = TOPIC_DEFINITIONS.find((item) => item.id === topic);
  if (!definition) throw new RangeError(`Unknown exercise topic: ${topic}`);
  if (!definition.difficulties.includes(difficulty)) {
    throw new RangeError(`Unknown difficulty for ${topic}: ${difficulty}`);
  }
  if (typeof random !== "function") throw new TypeError("random must be a function.");
  if (category !== undefined && topic !== "identify-category") {
    throw new TypeError("category can only be specified for identify-category exercises.");
  }
  if (category !== undefined && !CATEGORIES_BY_DIFFICULTY[difficulty].includes(category)) {
    throw new RangeError(`Unknown category for ${difficulty}: ${category}`);
  }

  const builders = {
    "identify-category": (level, source) => buildCategoryExercise(level, source, category),
    "order-categories": buildOrderingExercise,
    "compare-hands": buildComparisonExercise,
    "best-five": buildBestFiveExercise,
    "strategy-decision": buildStrategyExercise,
    probabilities: buildProbabilityExercise,
  };
  return deepFreeze(builders[topic](difficulty, random));
}

function buildProbabilityExercise(difficulty,random){
  const samples=[[10,20],[20,50],[15,45]];const [callAmount,pot]=samples[Math.floor(nextRandom(random)*samples.length)];
  const result=calculatePotOdds({callAmount,pot});const pct=Math.round(result.breakEvenEquity*1000)/10;
  return {topic:"probabilities",difficulty,type:"probabilities",prompt:`O pote tem ${pot} fichas antes da sua decisão e pagar custa ${callAmount}. Qual é a equity de equilíbrio aproximada, sem considerar empates, rake ou apostas futuras?`,scenario:{pot,callAmount,assumption:result.definition},options:[],answerKey:{percentage:pct}};
}

function buildStrategyExercise(difficulty, random) {
  const templates = [
    { position: "UTG", hero: [[7,"clubs"],[2,"diamonds"]], faced: 0, recommendation: "fold", rationale:"7-2 de naipes diferentes é uma mão inicial muito fraca; desistir evita investir numa situação desfavorável." ,context: "Todos antes de você desistiram." },
    { position: "BTN", hero: [[14,"spades"],[13,"spades"]], faced: 0, recommendation: "raise", rationale:"A-K do mesmo naipe é uma mão premium e, com todos desistindo até o botão, aumentar é a recomendação didática deste exemplo.",context: "Todos antes de você desistiram." },
    { position: "BB", hero: [[14,"hearts"],[12,"hearts"]], faced: 2, recommendation: "call", rationale:"A-Q do mesmo naipe é uma mão forte para defender contra esta abertura pequena; pagar completa 2 fichas.",context: "O botão abriu para 4 fichas; o small blind desistiu." },
  ];
  const t = templates[Math.floor(nextRandom(random) * templates.length)];
  const used = new Set(t.hero.map(([rank,suit]) => `${rank}:${suit}`));
  const deck = shuffle(Array.from({length:52},(_,i)=>card(Math.floor(i/4)+2,["clubs","diamonds","hearts","spades"][i%4])).filter(c=>!used.has(cardKey(c))), random);
  const hero = t.position === "UTG" ? 3 : t.position === "BTN" ? 0 : 2;
  const players = Array.from({length:6},(_,seat)=>({id:`p${seat}`,seat,stack:200,holeCards: seat===hero ? makeCards(t.hero) : [deck.pop(),deck.pop()]}));
  let state = createHand({players,buttonSeat:0,smallBlind:1,bigBlind:2,deck});
  if (t.position === "BTN") for (const id of ["p3","p4","p5"]) state = applyAction(state,id,"fold");
  if (t.position === "BB") {
    for (const id of ["p3","p4","p5"]) state = applyAction(state,id,"fold");
    state = applyAction(state,"p0","raise",{toAmount:4});
    state = applyAction(state,"p1","fold");
  }
  const actions = legalActions(state, state.nextActorId);
  return {topic:"strategy-decision",difficulty,type:"strategy-decision",prompt:"Qual ação você recomenda nesta situação? A recomendação é didática e depende das premissas descritas.",scenario:{position:t.position,cards:makeCards(t.hero),stack:200,bigBlinds:100,tableStacks:state.players.map(p=>({seat:p.seat,stack:p.stack})),tableSize:6,blinds:"1/2",ante:0,pot:state.pot,currentBet:state.currentBet,amountToCall:Math.max(0,state.currentBet-state.players.find(p=>p.id===state.nextActorId).roundBet),context:t.context,actions,rationale:t.rationale},options:["fold","check","call","bet","raise","all-in"],answerKey:{action:t.recommendation,rationale:t.rationale}};
}

function buildCategoryExercise(difficulty, random, selectedCategory) {
  const category = selectedCategory ?? pick(CATEGORIES_BY_DIFFICULTY[difficulty], random);
  const cards = makeHandForCategory(category, random);
  const evaluated = evaluateFiveCardHand(cards);
  return {
    topic: "identify-category",
    difficulty,
    type: "identify-category",
    prompt: `Identifique a categoria formada por estas cinco cartas: ${formatCards(cards)}.`,
    scenario: { cards },
    options: HAND_CATEGORIES,
    answerKey: { category: evaluated.category },
  };
}

function buildOrderingExercise(difficulty, random) {
  const count = { beginner: 3, intermediate: 5, advanced: 9 }[difficulty];
  const categories = shuffle(HAND_CATEGORIES, random).slice(0, count);
  const order = [...categories].sort((a, b) => HAND_CATEGORIES.indexOf(a) - HAND_CATEGORIES.indexOf(b));
  return {
    topic: "order-categories",
    difficulty,
    type: "order-categories",
    prompt: `Ordene estas categorias da mais fraca para a mais forte: ${categories.map((item) => CATEGORY_LABELS[item]).join(", ")}.`,
    scenario: { categories },
    options: categories,
    answerKey: { orderedCategories: order },
  };
}

function buildComparisonExercise(difficulty, random) {
  const template = pick(COMPARISON_SCENARIOS[difficulty], random);
  const board = makeCards(template.board);
  const swapPlayers = nextRandom(random) >= 0.5;
  const playerA = makeCards(swapPlayers ? template.playerB : template.playerA);
  const playerB = makeCards(swapPlayers ? template.playerA : template.playerB);
  validateCards([...board, ...playerA, ...playerB], { min: 9, max: 9 });
  const outcome = compareHands([...board, ...playerA], [...board, ...playerB]);
  const result = outcome > 0 ? "playerA" : outcome < 0 ? "playerB" : "tie";
  return {
    topic: "compare-hands",
    difficulty,
    type: "compare-hands",
    prompt: "Quem vence ao comparar as melhores mãos de cinco cartas? Se tiverem a mesma força, escolha empate.",
    scenario: { board, players: { playerA, playerB } },
    options: ["playerA", "tie", "playerB"],
    answerKey: { outcome: result },
  };
}

function buildBestFiveExercise(difficulty, random) {
  const cards = makeCards(pick(BEST_FIVE_SCENARIOS[difficulty], random));
  const best = evaluateBestHand(cards);
  const equivalentSelections = combinations(cards, 5)
    .filter((selection) => compareEvaluations(evaluateFiveCardHand(selection), best) === 0)
    .map((selection) => selection.map(cardKey).sort());
  return {
    topic: "best-five",
    difficulty,
    type: "best-five",
    prompt: `Escolha as cinco cartas que formam a melhor mão entre estas cartas: ${formatCards(cards)}.`,
    scenario: { cards },
    answerKey: {
      category: best.category,
      tiebreak: [...best.tiebreak],
      equivalentSelections,
    },
  };
}

function makeHandForCategory(category, random) {
  if (category === "high-card") {
    const rankSets = combinations(Array.from({ length: 13 }, (_, index) => index + 2), 5)
      .filter((ranks) => !isStraightRanks(ranks));
    const ranks = pick(rankSets, random);
    const suits = shuffle(["clubs", "diamonds", "hearts", "spades", "clubs"], random);
    if (new Set(suits).size === 1) suits[4] = "diamonds";
    return ranks.map((rank, index) => card(rank, suits[index]));
  }
  if (category === "one-pair") {
    const pairRank = randomRank(random);
    const kickers = chooseRanks(3, [pairRank], random);
    return [...cardsOfRank(pairRank, 2, random), ...kickers.map((rank) => card(rank, pickDifferentSuit(random, [])))];
  }
  if (category === "two-pair") {
    const [highPair, lowPair] = chooseRanks(2, [], random);
    const kicker = chooseRanks(1, [highPair, lowPair], random)[0];
    return [...cardsOfRank(highPair, 2, random), ...cardsOfRank(lowPair, 2, random), card(kicker, pickDifferentSuit(random, []))];
  }
  if (category === "three-of-a-kind") {
    const tripRank = randomRank(random);
    const kickers = chooseRanks(2, [tripRank], random);
    return [...cardsOfRank(tripRank, 3, random), ...kickers.map((rank) => card(rank, pickDifferentSuit(random, [])))];
  }
  if (category === "straight") {
    const ranks = makeStraightRanks(random);
    const suits = Array.from({ length: 5 }, () => pick(["clubs", "diamonds", "hearts", "spades"], random));
    if (suits.every((suit) => suit === suits[0])) suits[4] = pickDifferentSuit(random, [suits[0]]);
    return ranks.map((rank, index) => card(rank, suits[index]));
  }
  if (category === "flush") {
    const rankSets = combinations(Array.from({ length: 13 }, (_, index) => index + 2), 5)
      .filter((ranks) => !isStraightRanks(ranks));
    const suit = pick(["clubs", "diamonds", "hearts", "spades"], random);
    return pick(rankSets, random).map((rank) => card(rank, suit));
  }
  if (category === "full-house") {
    const [tripRank, pairRank] = chooseRanks(2, [], random);
    return [...cardsOfRank(tripRank, 3, random), ...cardsOfRank(pairRank, 2, random)];
  }
  if (category === "four-of-a-kind") {
    const quadRank = randomRank(random);
    const kicker = chooseRanks(1, [quadRank], random)[0];
    return [...cardsOfRank(quadRank, 4, random), card(kicker, pickDifferentSuit(random, []))];
  }
  if (category === "straight-flush") {
    const ranks = makeStraightRanks(random);
    const suit = pick(["clubs", "diamonds", "hearts", "spades"], random);
    return ranks.map((rank) => card(rank, suit));
  }
  throw new RangeError(`Unknown hand category: ${category}`);
}

function makeStraightRanks(random) {
  const start = pick([2, 3, 4, 5, 6, 7, 8, 9, 10], random);
  return [start, start + 1, start + 2, start + 3, start + 4];
}

function isStraightRanks(ranks) {
  const sorted = [...ranks].sort((a, b) => a - b);
  if (sorted.every((rank, index) => index === 0 || rank === sorted[index - 1] + 1)) return true;
  return sorted.join(",") === "2,3,4,5,14";
}

function cardsOfRank(rank, count, random) {
  return shuffle(["clubs", "diamonds", "hearts", "spades"], random)
    .slice(0, count)
    .map((suit) => card(rank, suit));
}

function chooseRanks(count, excluded, random) {
  return shuffle(Array.from({ length: 13 }, (_, index) => index + 2).filter((rank) => !excluded.includes(rank)), random).slice(0, count);
}

function randomRank(random) {
  return pick(Array.from({ length: 13 }, (_, index) => index + 2), random);
}

function pickDifferentSuit(random, excluded) {
  const choices = ["clubs", "diamonds", "hearts", "spades"].filter((suit) => !excluded.includes(suit));
  return pick(choices, random);
}

function makeCards(pairs) {
  return pairs.map(([rank, suit]) => card(rank, suit));
}

function formatCards(cards) {
  const suitSymbols = { clubs: "♣", diamonds: "♦", hearts: "♥", spades: "♠" };
  const rankSymbols = { 11: "J", 12: "Q", 13: "K", 14: "A" };
  return cards.map(({ rank, suit }) => `${rankSymbols[rank] ?? rank}${suitSymbols[suit]}`).join(" ");
}

function cardKey({ rank, suit }) {
  return `${rank}:${suit}`;
}

function combinations(items, size, start = 0, chosen = []) {
  if (chosen.length === size) return [chosen];
  const result = [];
  for (let index = start; index <= items.length - (size - chosen.length); index += 1) {
    result.push(...combinations(items, size, index + 1, [...chosen, items[index]]));
  }
  return result;
}

function pick(items, random) {
  return items[Math.floor(nextRandom(random) * items.length)];
}

function shuffle(items, random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(nextRandom(random) * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function nextRandom(random) {
  const value = random();
  if (typeof value !== "number" || value < 0 || value >= 1) {
    throw new RangeError("random must return a number greater than or equal to 0 and less than 1.");
  }
  return value;
}

function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}
