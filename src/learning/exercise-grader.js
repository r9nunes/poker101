import { HAND_CATEGORIES, compareEvaluations, evaluateBestHand, evaluateFiveCardHand } from "../poker/hand-evaluator.js";
import { validateCards } from "../poker/cards.js";

const CATEGORY_NAMES = Object.freeze({
  "high-card": "carta alta", "one-pair": "um par", "two-pair": "dois pares",
  "three-of-a-kind": "trinca", straight: "sequência", flush: "flush",
  "full-house": "trinca e par (full house)", "four-of-a-kind": "quadra",
  "straight-flush": "sequência do mesmo naipe (straight flush)",
});
const RANK_NAMES = Object.freeze({ 11: "valete", 12: "dama", 13: "rei", 14: "ás" });

/** Correct one generated exercise without depending on UI or session state. */
export function gradeExercise(exercise, response) {
  assertExercise(exercise);
  switch (exercise.type) {
    case "identify-category": {
      const answer = exercise.answerKey.category;
      const valid = response && typeof response === "object" && !Array.isArray(response);
      const isCorrect = valid && response.category === answer;
      return result(isCorrect, { category: answer }, isCorrect
        ? `Correto: a mão forma ${categoryDescription(answer)}.`
        : `A resposta correta é ${CATEGORY_NAMES[answer]}. ${capitalize(categoryDescription(answer))}.`);
    }
    case "order-categories": {
      const answer = [...exercise.answerKey.orderedCategories];
      const submitted = response?.orderedCategories;
      const isCorrect = Array.isArray(submitted) && submitted.length === answer.length && submitted.every((v, i) => v === answer[i]);
      const ordered = answer.map((id) => CATEGORY_NAMES[id]).join(", ");
      return result(isCorrect, { orderedCategories: answer }, isCorrect
        ? `Correto. Da mais fraca para a mais forte: ${ordered}. Cada categoria vence as anteriores.`
        : `A ordem correta, da mais fraca para a mais forte, é: ${ordered}.`);
    }
    case "compare-hands": {
      const { board, players } = exercise.scenario;
      const a = evaluateBestHand([...board, ...players.playerA]);
      const b = evaluateBestHand([...board, ...players.playerB]);
      const comparison = compareEvaluations(a, b);
      const outcome = comparison > 0 ? "playerA" : comparison < 0 ? "playerB" : "tie";
      if (outcome !== exercise.answerKey.outcome) throw new TypeError("Exercise answerKey does not match its scenario.");
      const submitted = response?.outcome;
      const isCorrect = submitted === outcome;
      const comparisonText = describeComparison(a, b, outcome);
      return result(isCorrect, { outcome }, isCorrect
        ? `Correto. ${comparisonText}`
        : `A resposta correta é ${outcome === "tie" ? "empate" : `vitória do jogador ${outcome === "playerA" ? "A" : "B"}`}. ${comparisonText}`);
    }
    case "best-five": {
      const cards = exercise.scenario.cards;
      const best = evaluateBestHand(cards);
      if (best.category !== exercise.answerKey.category || !sameArray(best.tiebreak, exercise.answerKey.tiebreak)) {
        throw new TypeError("Exercise answerKey does not match its scenario.");
      }
      const bestKeys = exercise.answerKey.equivalentSelections?.[0];
      if (!Array.isArray(bestKeys) || bestKeys.length !== 5) throw new TypeError("Malformed best-five answerKey.");
      const byKey = new Map(cards.map((c) => [key(c), c]));
      const canonical = bestKeys.map((k) => byKey.get(k));
      if (canonical.some((c) => !c)) throw new TypeError("Malformed best-five answerKey selection.");
      const correctAnswer = { selectedCards: canonical.map(({ rank, suit }) => ({ rank, suit })) };
      const submitted = response?.selectedCards;
      let isCorrect = false;
      if (Array.isArray(submitted) && submitted.length === 5) {
        try {
          validateCards(submitted, { min: 5, max: 5 });
          const allowed = new Set(cards.map(key));
          if (submitted.every((c) => allowed.has(key(c)))) {
            isCorrect = compareEvaluations(evaluateFiveCardHand(submitted), best) === 0;
          }
        } catch { /* An invalid answer is graded incorrect, not thrown. */ }
      }
      const desc = `${CATEGORY_NAMES[best.category]}${formatTiebreak(best)}`;
      return result(isCorrect, correctAnswer, isCorrect
        ? `Correto. Essas cinco cartas formam a melhor mão possível: ${desc}. A ordem das cartas não altera a mão.`
        : `A seleção correta forma ${desc}. Escolha cinco cartas do cenário; entre elas, esta mão tem a maior força.`);
    }
    case "strategy-decision": {
      const action = exercise.answerKey.action;
      const legal = exercise.scenario.actions.includes(response?.action);
      const isCorrect = response?.action === action;
      const state = !legal ? "Essa ação não é legal nesta situação." : isCorrect ? "Essa ação é legal e corresponde à recomendação didática." : "Essa ação é legal, mas não é a recomendação didática deste exemplo.";
      const legalText=exercise.scenario.actions.join(", ");
      return result(isCorrect,{action},`${state} Ações legais: ${legalText}. ${exercise.answerKey.rationale} A recomendação considera apenas as premissas informadas; outras estratégias podem variar.`);
    }
    case "probabilities": {
      const submitted=Number(response?.percentage);const expected=exercise.answerKey.percentage;
      const isCorrect=Number.isFinite(submitted)&&Math.abs(submitted-expected)<=0.1;
      return result(isCorrect,{percentage:expected},isCorrect?`Correto. O ponto de equilíbrio é ${expected}%. ${exercise.scenario.assumption}`:`O valor aproximado é ${expected}%. ${exercise.scenario.assumption}`);
    }
    default: throw new RangeError(`Unsupported exercise type: ${exercise.type}`);
  }
}

function assertExercise(exercise) {
  if (!exercise || typeof exercise !== "object") throw new TypeError("Malformed exercise occurrence.");
  if (!["identify-category", "order-categories", "compare-hands", "best-five", "strategy-decision", "probabilities"].includes(exercise.type)) {
    throw new RangeError(`Unsupported exercise type: ${exercise.type}`);
  }
  if (!exercise.answerKey || !exercise.scenario) throw new TypeError("Malformed exercise occurrence.");
  const key = exercise.answerKey;
  try {
    if (exercise.type === "identify-category") {
      validateCards(exercise.scenario.cards, { min: 5, max: 5 });
      if (!HAND_CATEGORIES.includes(key.category) || evaluateFiveCardHand(exercise.scenario.cards).category !== key.category) throw new Error();
    } else if (exercise.type === "order-categories") {
      if (!Array.isArray(key.orderedCategories) || !key.orderedCategories.length || key.orderedCategories.some((c) => !HAND_CATEGORIES.includes(c)) || new Set(key.orderedCategories).size !== key.orderedCategories.length) throw new Error();
    } else if (exercise.type === "compare-hands") {
      const { board, players } = exercise.scenario;
      validateCards([...board, ...players.playerA, ...players.playerB], { min: 9, max: 9 });
      if (!["playerA", "playerB", "tie"].includes(key.outcome)) throw new Error();
    } else if (exercise.type === "best-five") {
      validateCards(exercise.scenario.cards, { min: 5, max: 7 });
      if (!HAND_CATEGORIES.includes(key.category) || !Array.isArray(key.tiebreak) || !key.tiebreak.every(Number.isInteger)) throw new Error();
    } else if(exercise.type==="strategy-decision") {
      validateCards(exercise.scenario.cards,{min:2,max:2});
      if(!["fold","check","call","bet","raise","all-in"].includes(key.action)||!Array.isArray(exercise.scenario.actions)||!exercise.scenario.actions.includes(key.action)||typeof key.rationale!=="string") throw new Error();
    } else {
      if(!Number.isFinite(key.percentage)||!Number.isInteger(exercise.scenario.callAmount)||!Number.isInteger(exercise.scenario.pot))throw new Error();
    }
  } catch (error) {
    if (error instanceof RangeError && error.message.startsWith("Unsupported exercise type")) throw error;
    throw new TypeError("Malformed exercise occurrence or answerKey.");
  }
}

function result(isCorrect, correctAnswer, explanation) { return { isCorrect: Boolean(isCorrect), correctAnswer, explanation }; }
function key(card) { return `${card.rank}:${card.suit}`; }
function sameArray(a, b) { return Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i]); }
function categoryDescription(id) {
  const patterns = {
    "high-card": "a carta mais alta decide, sem formar outra combinação",
    "one-pair": "duas cartas do mesmo valor",
    "two-pair": "dois pares de valores diferentes",
    "three-of-a-kind": "três cartas do mesmo valor",
    straight: "cinco valores em sequência",
    flush: "cinco cartas do mesmo naipe",
    "full-house": "uma trinca e um par",
    "four-of-a-kind": "quatro cartas do mesmo valor",
    "straight-flush": "cinco valores em sequência, todos do mesmo naipe",
  };
  return patterns[id];
}
function describeComparison(a, b, outcome) {
  const aDesc = describeHand(a), bDesc = describeHand(b);
  if (outcome === "tie") return `Jogador A: ${aDesc}; jogador B: ${bDesc}. Os valores de desempate são iguais, então há empate; naipe não desempata.`;
  const winner = outcome === "playerA" ? "A" : "B";
  const loser = outcome === "playerA" ? "B" : "A";
  const winningHand = outcome === "playerA" ? a : b;
  const losingHand = outcome === "playerA" ? b : a;
  let reason = `A categoria ${CATEGORY_NAMES[winningHand.category]} supera ${CATEGORY_NAMES[losingHand.category]}.`;
  if (winningHand.category === losingHand.category) reason = `As categorias são iguais; os valores de desempate (incluindo kickers, quando necessário) favorecem o jogador ${winner}.`;
  return `Jogador A: ${aDesc}; jogador B: ${bDesc}. O jogador ${winner} vence ${loser}. ${reason}`;
}
function describeHand(hand) { return `${CATEGORY_NAMES[hand.category]}${formatTiebreak(hand)}`; }
function formatTiebreak(hand) {
  const values = hand.tiebreak.map((n) => RANK_NAMES[n] ?? String(n));
  return values.length ? ` (desempate: ${values.join(", ")})` : "";
}
function capitalize(text) { return text[0].toUpperCase() + text.slice(1); }
