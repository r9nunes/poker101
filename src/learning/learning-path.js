const RECOMMENDED_PATH = Object.freeze([
  Object.freeze({
    id: "m00",
    title: "Primeiros passos no Texas Hold’em",
    order: 1,
    contentPath: "content/v1/introduction.md",
    practiceTopic: "identify-category",
    available: true,
    canStartAt: true,
  }),
  Object.freeze({
    id: "m01",
    title: "Cartas e baralho",
    order: 2,
    contentPath: "content/v1/modules/m01-cards-and-deck.md",
    practiceTopic: "identify-category",
    available: true,
    canStartAt: true,
  }),
  Object.freeze({
    id: "m02",
    title: "Combinações de mãos",
    order: 3,
    contentPath: "content/v1/modules/m02-hand-combinations.md",
    practiceTopic: "identify-category",
    available: true,
    canStartAt: true,
  }),
  Object.freeze({
    id: "m03",
    title: "Hierarquia das mãos",
    order: 4,
    contentPath: "content/v1/modules/m03-hand-ranking.md",
    practiceTopic: "order-categories",
    available: true,
    canStartAt: true,
  }),
  Object.freeze({
    id: "m04",
    title: "Desempates e kickers",
    order: 5,
    contentPath: "content/v1/modules/m04-tiebreakers.md",
    practiceTopic: "compare-hands",
    available: true,
    canStartAt: true,
  }),
  Object.freeze({
    id: "m05",
    title: "Escolher a melhor mão de cinco cartas",
    order: 6,
    contentPath: "content/v1/modules/m05-best-five.md",
    practiceTopic: "best-five",
    available: true,
    canStartAt: true,
  }),
]);

/** Return the V1 learning path, optionally starting from any available module. */
export function getRecommendedLearningPath({ startAt } = {}) {
  if (startAt === undefined) return RECOMMENDED_PATH;
  const startIndex = RECOMMENDED_PATH.findIndex(({ id }) => id === startAt);
  if (startIndex < 0) throw new RangeError(`Unknown or unavailable learning module: ${startAt}`);
  return Object.freeze(RECOMMENDED_PATH.slice(startIndex));
}
