import { createDeck, validateCards } from "./cards.js";
import { compareEvaluations, evaluateBestHand } from "./hand-evaluator.js";

const STREETS = Object.freeze(["preflop", "flop", "turn", "river"]);
const ACTIONS = Object.freeze(["fold", "check", "call", "bet", "raise", "all-in"]);

/** Create an immutable No-Limit hand. Deck order is caller supplied for deterministic simulations. */
export function createHand({ players, buttonSeat, smallBlind, bigBlind, deck = createDeck() }) {
  if (!Array.isArray(players) || players.length < 2 || players.length > 10) throw new RangeError("A hand requires 2 to 10 players.");
  if (!Number.isInteger(smallBlind) || smallBlind < 1 || !Number.isInteger(bigBlind) || bigBlind < smallBlind) throw new RangeError("Blinds must be positive integer chip amounts, with big blind at least the small blind.");
  const seats = new Set();
  const ids = new Set();
  for (const p of players) {
    if (!p || !(typeof p.id === "string" || (typeof p.id === "number" && Number.isFinite(p.id))) || ids.has(p.id) || !Number.isInteger(p.seat) || seats.has(p.seat) || !Number.isInteger(p.stack) || p.stack < 1) throw new TypeError("Players need unique string/number ids and seats and positive integer stacks.");
    ids.add(p.id); seats.add(p.seat);
    if (p.holeCards && (!Array.isArray(p.holeCards) || p.holeCards.length !== 2)) throw new RangeError("Each player must have exactly two private cards.");
  }
  if (players.some((p) => Boolean(p.holeCards)) && players.some((p) => !p.holeCards)) throw new TypeError("Supply private cards for every player or let the engine deal all private cards.");
  if (!seats.has(buttonSeat)) throw new RangeError("Button seat must belong to a player.");
  const ordered = [...players].sort((a, b) => a.seat - b.seat);
  const known = ordered.flatMap((p) => p.holeCards ?? []);
  validateCards([...known, ...deck], { min: 1, max: 52 });
  if (known.length + deck.length !== 52) throw new RangeError("The supplied private cards and undealt cards must form a complete 52-card deck.");
  let remaining = [...deck];
  // Deal clockwise, one card per player per pass, skipping already supplied private cards.
  const dealt = ordered.map((p) => ({ ...p, holeCards: p.holeCards ? [...p.holeCards] : [] }));
  const dealOrder = dealt.length === 2 ? [dealt.find((p) => p.seat === buttonSeat), ...rotateAfter(dealt, buttonSeat).filter((p) => p.seat !== buttonSeat)] : rotateAfter(dealt, buttonSeat);
  for (let pass = 0; pass < 2; pass += 1) for (const p of dealOrder) if (!players.find((x) => x.id === p.id).holeCards) {
    if (!remaining.length) throw new RangeError("Not enough cards to deal private cards.");
    p.holeCards.push(remaining.shift());
  }
  validateCards([...dealt.flatMap((p) => p.holeCards), ...remaining], { min: 1, max: 52 });
  const ring = rotateAfter(dealt, buttonSeat);
  const headsUp = dealt.length === 2;
  const sb = headsUp ? dealt.find((p) => p.seat === buttonSeat) : ring[0];
  const bb = headsUp ? ring[0] : ring[1];
  const statePlayers = dealt.map((p) => ({ id: p.id, seat: p.seat, stack: p.stack, holeCards: p.holeCards, status: "active", committed: 0, roundBet: 0 }));
  postBlind(statePlayers.find((p) => p.id === sb.id), smallBlind);
  postBlind(statePlayers.find((p) => p.id === bb.id), bigBlind);
  const state = { players: statePlayers, board: [], deck: remaining, buttonSeat, smallBlind, bigBlind, street: "preflop", currentBet: Math.max(...statePlayers.map((p) => p.roundBet)), lastFullRaise: bigBlind, actedSinceFullRaise: [], actedAtBet: [], nextActorId: null, status: "betting", result: null };
  state.nextActorId = nextEligible(state, bb.seat)?.id ?? null;
  if (state.nextActorId == null) return progress(state);
  return freezeState(state);
}

/** Return legal action names for the current actor (amounts are supplied as total street contribution). */
export function legalActions(state, playerId = state.nextActorId) {
  const p = actor(state, playerId);
  if (!p || state.status !== "betting") return Object.freeze([]);
  const due = Math.max(0, state.currentBet - p.roundBet);
  const actions = ["fold"];
  if (due === 0) actions.push("check");
  else actions.push("call");
  const maxTarget = p.roundBet + p.stack;
  const minTarget = state.currentBet === 0 ? state.bigBlind : state.currentBet + state.lastFullRaise;
  const priorBet = state.actedAtBet.find(([id]) => id === playerId)?.[1];
  const mayRaise = priorBet === undefined || state.currentBet - priorBet >= state.lastFullRaise;
  const canBeCalledByAnotherPlayer = state.players.filter((x) => x.status === "active").length > 1;
  if (canBeCalledByAnotherPlayer && p.stack > due && mayRaise && maxTarget >= minTarget) actions.push(state.currentBet === 0 ? "bet" : "raise");
  if (p.stack > 0 && (p.stack <= due || (canBeCalledByAnotherPlayer && mayRaise && maxTarget > state.currentBet))) actions.push("all-in");
  return Object.freeze(actions);
}

/** Apply one legal action and return a new immutable state. Raise/bet toAmount is total street contribution. */
export function applyAction(state, playerId, action, { toAmount } = {}) {
  if (!ACTIONS.includes(action)) throw new RangeError(`Unknown action: ${action}`);
  const p = actor(state, playerId);
  if (!p || state.status !== "betting" || state.nextActorId !== playerId) throw new Error("Action is out of turn or the hand is not accepting actions.");
  const players = state.players.map((x) => ({ ...x }));
  const target = players.find((x) => x.id === playerId);
  const due = Math.max(0, state.currentBet - target.roundBet);
  let amount = 0;
  let currentBet = state.currentBet;
  let lastFullRaise = state.lastFullRaise;
  let acted = [...state.actedSinceFullRaise];
  let actedAtBet = [...state.actedAtBet];
  if (action === "fold") target.status = "folded";
  else if (action === "check") { if (due !== 0) throw new Error("Cannot check while facing a bet."); }
  else if (action === "call") { if (due === 0) throw new Error("Nothing to call; check instead."); amount = Math.min(due, target.stack); }
  else if (action === "all-in") {
    amount = target.stack;
    const allInTarget = target.roundBet + amount;
    const onlyPlayerAbleToCall = players.filter((x) => x.status === "active").length <= 1;
    if (onlyPlayerAbleToCall && allInTarget > currentBet) throw new Error("No other active player can call an additional raise.");
    if (allInTarget > currentBet) {
      const priorBet = actedAtBet.find(([id]) => id === playerId)?.[1];
      if (currentBet > 0 && priorBet !== undefined && currentBet - priorBet < lastFullRaise) throw new Error("A short all-in did not reopen raising for this player.");
      const increment = allInTarget - currentBet;
      const minimum = currentBet === 0 ? state.bigBlind : lastFullRaise;
      if (increment >= minimum) { lastFullRaise = increment; acted = []; actedAtBet = []; }
      currentBet = allInTarget;
    }
  }
  else {
    if ((action === "bet") !== (currentBet === 0)) throw new Error(currentBet === 0 ? "Use bet when no bet is open." : "Use raise when facing a bet.");
    const priorBet = actedAtBet.find(([id]) => id === playerId)?.[1];
    if (currentBet > 0 && priorBet !== undefined && currentBet - priorBet < lastFullRaise) throw new Error("A short all-in did not reopen raising for this player.");
    if (!Number.isInteger(toAmount) || toAmount <= currentBet || toAmount > target.roundBet + target.stack) throw new RangeError("Bet/raise target must be an integer above the current bet and within the stack.");
    const increment = toAmount - currentBet;
    const minimum = currentBet === 0 ? state.bigBlind : lastFullRaise;
    const isAllIn = toAmount === target.roundBet + target.stack;
    if (increment < minimum && !(isAllIn && action === "all-in")) throw new RangeError("Bet or raise is below the minimum; use all-in only when the entire stack is committed.");
    amount = toAmount - target.roundBet;
    currentBet = toAmount;
    if (increment >= minimum) { lastFullRaise = increment; acted = []; actedAtBet = []; }
  }
  target.stack -= amount; target.roundBet += amount; target.committed += amount;
  if (target.stack === 0 && target.status !== "folded") target.status = "all-in";
  if (target.roundBet > currentBet) currentBet = target.roundBet;
  if (!acted.includes(playerId)) acted.push(playerId);
  actedAtBet = actedAtBet.filter(([id]) => id !== playerId);
  actedAtBet.push([playerId, currentBet]);
  return progress({ ...state, players, currentBet, lastFullRaise, actedSinceFullRaise: acted, actedAtBet, nextActorId: playerId });
}

/** Advance automatically when action is complete; otherwise leave the next actor set. */
function progress(s) {
  const live = s.players.filter((p) => p.status !== "folded");
  if (live.length === 1) {
    const refunded = returnUncalled(s);
    const pot = refunded.players.reduce((sum, p) => sum + p.committed, 0);
    return freezeState({ ...refunded, status: "complete", nextActorId: null, result: { type: "uncontested", winners: [live[0].id], pot, payouts: { [live[0].id]: pot } } });
  }
  const canAct = live.filter((p) => p.status === "active");
  if (s.status !== "betting") return freezeState(s);
  const roundDone = canAct.every((p) => p.roundBet === s.currentBet && s.actedSinceFullRaise.includes(p.id));
  if (!roundDone) {
    const next = nextEligible(s, seatOf(s, s.nextActorId), s.actedSinceFullRaise);
    return freezeState({ ...s, nextActorId: next?.id ?? canAct[0]?.id ?? null });
  }
  const sidePot = needsSidePot(s.players);
  if (sidePot) return freezeState({ ...s, status: "unsupported", nextActorId: null });
  if (canAct.length <= 1 && live.some((p) => p.status === "all-in")) return runout({ ...s, status: sidePot ? "unsupported" : "showdown", nextActorId: null });
  if (s.street === "river") return freezeState({ ...returnUncalled(s), status: "showdown", nextActorId: null });
  const nextStreet = STREETS[STREETS.indexOf(s.street) + 1];
  const count = nextStreet === "flop" ? 3 : 1;
  const deck = [...s.deck];
  const burn = deck.shift();
  const board = [...s.board, ...deck.splice(0, count)];
  if (!burn || board.length !== (nextStreet === "flop" ? 3 : nextStreet === "turn" ? 4 : 5)) throw new RangeError("Not enough cards to complete the board.");
  const resetPlayers = s.players.map((p) => ({ ...p, roundBet: 0 }));
  const ns = { ...s, players: resetPlayers, deck, board, street: nextStreet, currentBet: 0, lastFullRaise: s.bigBlind, actedSinceFullRaise: [], actedAtBet: [], status: "betting", nextActorId: null };
  const first = nextEligible(ns, s.buttonSeat);
  ns.nextActorId = first?.id ?? null;
  if (!first) return runout({ ...ns, status: sidePot ? "unsupported" : "showdown" });
  return freezeState(ns);
}

export function resolveShowdown(state) {
  if (state.status === "unsupported") return Object.freeze({ type: "unsupported", reason: "side-pot-required" });
  if (state.status !== "showdown" && state.status !== "complete") throw new Error("Hand has not reached showdown.");
  if (state.result?.type === "uncontested") return state.result;
  if (state.status === "showdown" && needsSidePot(state.players)) return Object.freeze({ type: "unsupported", reason: "side-pot-required" });
  const contenders = state.players.filter((p) => p.status !== "folded");
  const evaluated = contenders.map((p) => ({ id: p.id, evaluation: evaluateBestHand([...p.holeCards, ...state.board]) }));
  let best = evaluated[0].evaluation;
  for (const item of evaluated.slice(1)) if (compareEvaluations(item.evaluation, best) > 0) best = item.evaluation;
  const winners = evaluated.filter((x) => compareEvaluations(x.evaluation, best) === 0).map((x) => x.id);
  const pot = state.players.reduce((sum, p) => sum + p.committed, 0);
  const share = Math.floor(pot / winners.length);
  let odd = pot % winners.length;
  const ordered = rotateAfter(state.players, state.buttonSeat);
  const payouts = Object.fromEntries(winners.map((id) => [id, share]));
  for (const p of ordered) if (odd && winners.includes(p.id)) { payouts[p.id] += 1; odd -= 1; }
  return deepFreeze({ type: "showdown", winners, pot, payouts, evaluations: evaluated });
}

function runout(s) {
  let deck = [...s.deck]; let board = [...s.board];
  while (board.length < 5) { deck.shift(); board.push(...deck.splice(0, board.length === 0 ? 3 : 1)); }
  const status = needsSidePot(s.players) ? "unsupported" : "showdown";
  return freezeState({ ...returnUncalled({ ...s, deck, board, street: "river" }), status, nextActorId: null });
}
function needsSidePot(players) {
  const live = players.filter((p) => p.status !== "folded");
  if (live.length < 2) return false;
  const base = Math.min(...live.map((p) => p.committed));
  const levels = [...new Set(players.map((p) => p.committed))];
  return levels.some((level) => level > base && players.filter((p) => p.committed >= level).length >= 2);
}
function returnUncalled(s) {
  const max = Math.max(...s.players.map((p) => p.committed));
  const leaders = s.players.filter((p) => p.committed === max);
  if (leaders.length !== 1 || leaders[0].status === "folded") return s;
  const second = Math.max(0, ...s.players.filter((p) => p.id !== leaders[0].id).map((p) => p.committed));
  const refund = max - second;
  if (!refund) return s;
  return { ...s, players: s.players.map((p) => p.id === leaders[0].id ? { ...p, committed: p.committed - refund, roundBet: Math.max(0, p.roundBet - refund), stack: p.stack + refund, status: p.status === "all-in" ? "active" : p.status } : p) };
}
function postBlind(p, blind) { const amount = Math.min(blind, p.stack); p.stack -= amount; p.roundBet = amount; p.committed = amount; if (!p.stack) p.status = "all-in"; }
function rotateAfter(players, seat) { const at = players.findIndex((p) => p.seat === seat); return [...players.slice(at + 1), ...players.slice(0, at + 1)]; }
function nextEligible(state, afterSeat, acted = []) {
  const ring = [...state.players].sort((a, b) => a.seat - b.seat);
  const start = ring.findIndex((p) => p.seat === afterSeat);
  for (let i = 1; i <= ring.length; i += 1) {
    const p = ring[(start + i) % ring.length];
    if (p.status === "active" && (!acted.includes(p.id) || p.roundBet !== state.currentBet)) return p;
  }
  return null;
}
function actor(state, id) { return state.players.find((p) => p.id === id); }
function seatOf(state, id) { return state.players.find((p) => p.id === id)?.seat ?? state.buttonSeat; }
function freezeState(state) {
  return Object.freeze({ ...state, pot: state.players.reduce((sum, p) => sum + p.committed, 0), players: Object.freeze(state.players.map((p) => Object.freeze({ ...p, holeCards: freezeCards(p.holeCards) }))), board: freezeCards(state.board), deck: freezeCards(state.deck), actedSinceFullRaise: Object.freeze([...state.actedSinceFullRaise]), actedAtBet: deepFreeze(state.actedAtBet.map((entry) => [...entry])), result: state.result && deepFreeze(state.result) });
}
function freezeCards(cards) { return Object.freeze(cards.map(({ rank, suit }) => Object.freeze({ rank, suit }))); }
function deepFreeze(value) {
  if (!value || typeof value !== "object") return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.isFrozen(value) ? value : Object.freeze(value);
}
