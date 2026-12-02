import { applyAction, createHand, legalActions, resolveShowdown } from "../poker/no-limit.js";
import { createDeck } from "../poker/cards.js";

const USER_ID = "learner";
const OPPONENT_ID = "practice-opponent";

/** Start a heads-up teaching hand. Tests can inject a fixed complete deck. */
export function createGuidedHand({ deck, random = Math.random } = {}) {
  const dealtDeck = deck ? [...deck] : shuffle(createDeck(), random);
  const state = createHand({
    players: [{ id: USER_ID, seat: 0, stack: 100 }, { id: OPPONENT_ID, seat: 1, stack: 100 }],
    buttonSeat: 0,
    smallBlind: 1,
    bigBlind: 2,
    deck: dealtDeck,
  });
  return freezeSession({ userId: USER_ID, opponentId: OPPONENT_ID, state, history: [] });
}

/** Apply a learner action, then advance the transparent passive opponent until the learner acts again. */
export function actGuidedHand(session, action, options = {}) {
  if (session.state.nextActorId !== session.userId || session.state.status !== "betting") throw new Error("The learner cannot act in this state.");
  if (!legalActions(session.state, session.userId).includes(action)) throw new Error("That action is not legal in the current state.");
  const history = [...session.history];
  let state = applyAction(session.state, session.userId, action, options);
  history.push(actionEvent(session.state, state, session.userId, action));
  while (state.status === "betting" && state.nextActorId === session.opponentId) {
    const available = legalActions(state, session.opponentId);
    const opponentAction = available.includes("check") ? "check" : available.includes("call") ? "call" : null;
    if (!opponentAction) throw new Error("The didactic opponent has no supported passive action in this state.");
    const previous = state;
    state = applyAction(state, session.opponentId, opponentAction);
    history.push(actionEvent(previous, state, session.opponentId, opponentAction));
  }
  return freezeSession({ ...session, state, history });
}

/** Return only information the interface may reveal to the learner. */
export function getGuidedHandView(session) {
  const { state, userId, opponentId } = session;
  const showdown = state.status === "showdown";
  const result = state.status === "showdown" || state.status === "complete" ? resolveShowdown(state) : null;
  return Object.freeze({
    status: state.status,
    street: state.street,
    board: state.board,
    pot: state.pot,
    currentBet: state.currentBet,
    nextActorId: state.nextActorId,
    actions: state.nextActorId === userId ? legalActions(state, userId) : Object.freeze([]),
    players: Object.freeze(state.players.map((player) => Object.freeze({
      id: player.id,
      isLearner: player.id === userId,
      seat: player.seat,
      position: player.id === userId ? "Botão · blind pequeno" : "Blind grande",
      stack: player.stack,
      roundBet: player.roundBet,
      committed: player.committed,
      status: player.status,
      holeCards: player.id === userId || showdown || state.status === "complete" ? player.holeCards : null,
    }))),
    result,
    history: session.history,
  });
}

function actionEvent(before, after, playerId, action) {
  const oldPlayer = before.players.find((player) => player.id === playerId);
  const newPlayer = after.players.find((player) => player.id === playerId);
  const invested = newPlayer.committed - oldPlayer.committed;
  const name = playerId === USER_ID ? "Você" : "Oponente didático";
  const explanations = {
    fold: `${name} desistiu da mão.`,
    check: `${name} passou sem apostar.`,
    call: `${name} pagou ${invested} ${invested === 1 ? "ficha" : "fichas"}.`,
    bet: `${name} apostou ${newPlayer.roundBet} ${newPlayer.roundBet === 1 ? "ficha" : "fichas"} no total desta rodada.`,
    raise: `${name} aumentou para ${newPlayer.roundBet} fichas no total desta rodada.`,
    "all-in": `${name} colocou ${invested} ${invested === 1 ? "ficha" : "fichas"} e ficou all-in.`,
  };
  return Object.freeze({ playerId, action, street: before.street, invested, explanation: explanations[action] });
}

function shuffle(cards, random) {
  const shuffled = [...cards];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function freezeSession(session) {
  return Object.freeze({ ...session, history: Object.freeze([...session.history]) });
}
