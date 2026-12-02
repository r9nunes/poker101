import { EXERCISE_DIFFICULTIES, getExerciseOptions } from "./exercise-generator.js";
import { PROGRESS_STORAGE_KEY } from "./progress-store.js";
import { SESSION_HISTORY_KEY } from "./session-history.js";

const SESSION_KEYS = ["id", "format", "topics", "difficulty", "mode", "plannedCount", "startedAt", "endedAt", "status", "results"];
const ATTEMPT_KEYS = ["topic", "difficulty", "isCorrect", "recordedAt"];
const TOPICS = new Set(getExerciseOptions().map(({ id }) => id));

export function parseProgressBackup(serialized) {
  if (typeof serialized !== "string") throw new TypeError("O conteúdo do backup precisa ser texto.");
  let parsed;
  try { parsed = JSON.parse(serialized); }
  catch (error) { throw new TypeError("O arquivo não contém JSON válido.", { cause: error }); }
  return validateProgressBackup(parsed);
}

export function validateProgressBackup(value) {
  if (!isRecord(value) || !hasExactKeys(value, ["application", "schemaVersion", "exportedAt", "progress", "sessions"])) {
    throw new TypeError("O envelope do backup está malformado ou contém campos desconhecidos.");
  }
  if (value.application !== "Poker101" || value.schemaVersion !== 1) throw new RangeError("Aplicação ou versão do backup não suportada.");
  if (!isCanonicalUtc(value.exportedAt)) throw new TypeError("A data de exportação não é um timestamp UTC válido.");
  if (!isRecord(value.progress) || !hasExactKeys(value.progress, ["attempts"]) || !Array.isArray(value.progress.attempts)) {
    throw new TypeError("O progresso do backup está malformado.");
  }
  validateAttempts(value.progress.attempts);
  validateSessions(value.sessions);
  return clone({ application: value.application, schemaVersion: value.schemaVersion, exportedAt: value.exportedAt,
    progress: { attempts: value.progress.attempts }, sessions: value.sessions });
}

/** Reads and validates both current local stores without modifying either key. */
export function readLocalProgress(storage = globalThis.localStorage) {
  assertStorage(storage);
  const raw = { progress: storage.getItem(PROGRESS_STORAGE_KEY), sessions: storage.getItem(SESSION_HISTORY_KEY) };
  const attempts = raw.progress === null ? [] : parseEnvelope(raw.progress, "attempts", validateAttempts);
  const sessions = raw.sessions === null ? [] : parseEnvelope(raw.sessions, "sessions", validateSessions);
  return { attempts: clone(attempts), sessions: clone(sessions), raw };
}

/** Prepare a final replacement/merge plan. This function has no storage side effects. */
export function buildProgressImportPlan({ backup, current, mode, conflictChoices = {} } = {}) {
  const validBackup = validateProgressBackup(backup);
  if (!current || !Array.isArray(current.attempts) || !Array.isArray(current.sessions)) throw new TypeError("O estado local validado é obrigatório.");
  if (mode !== "merge" && mode !== "replace") throw new RangeError("Escolha mesclar ou substituir.");
  if (mode === "replace") return completePlan(validBackup.progress.attempts, validBackup.sessions, current.raw, {
    mode, attemptsAdded: validBackup.progress.attempts.length, attemptsDeduplicated: 0,
    sessionsAdded: validBackup.sessions.length, sessionsDeduplicated: 0, sessionsKeptLocal: 0, sessionsReplaced: 0, sessionsCopied: 0,
  });

  const attempts = clone(current.attempts);
  const attemptKeys = new Set(attempts.map(attemptIdentity));
  let attemptsDeduplicated = 0;
  for (const attempt of validBackup.progress.attempts) {
    const key = attemptIdentity(attempt);
    if (attemptKeys.has(key)) attemptsDeduplicated += 1;
    else { attempts.push(clone(attempt)); attemptKeys.add(key); }
  }

  const sessions = clone(current.sessions);
  const currentById = new Map(sessions.map((session, index) => [session.id, index]));
  const reservedIds = new Set([...sessions.map(session => session.id), ...validBackup.sessions.map(session => session.id)]);
  const conflicts = [];
  const choices = conflictChoices && typeof conflictChoices === "object" ? conflictChoices : {};
  const summary = { mode, attemptsAdded: validBackup.progress.attempts.length - attemptsDeduplicated, attemptsDeduplicated,
    sessionsAdded: 0, sessionsDeduplicated: 0, sessionsKeptLocal: 0, sessionsReplaced: 0, sessionsCopied: 0 };

  for (const incoming of validBackup.sessions) {
    const copyPrefix = `${incoming.id}-backup-copy-`;
    if (sessions.some(session => session.id.startsWith(copyPrefix) && sameSessionContent(session, incoming))) {
      summary.sessionsDeduplicated += 1;
      continue;
    }
    const index = currentById.get(incoming.id);
    if (index === undefined) { currentById.set(incoming.id, sessions.length); sessions.push(clone(incoming)); summary.sessionsAdded += 1; continue; }
    const local = sessions[index];
    if (canonical(local) === canonical(incoming)) { summary.sessionsDeduplicated += 1; continue; }
    const choice = Object.hasOwn(choices, incoming.id) ? choices[incoming.id] : null;
    if (!choice) { conflicts.push({ id: incoming.id, local: summarizeSession(local), backup: summarizeSession(incoming) }); continue; }
    if (choice === "local") summary.sessionsKeptLocal += 1;
    else if (choice === "backup") { sessions[index] = clone(incoming); summary.sessionsReplaced += 1; }
    else if (choice === "both") {
      const copy = clone(incoming); copy.id = uniqueImportedId(incoming.id, reservedIds);
      reservedIds.add(copy.id); currentById.set(copy.id, sessions.length); sessions.push(copy); summary.sessionsCopied += 1;
    } else throw new RangeError(`Escolha inválida para conflito de sessão ${incoming.id}.`);
  }
  if (conflicts.length) return { complete: false, conflicts, summary };
  return completePlan(attempts, sessions, current.raw, summary);
}

/** Commit both storage envelopes. On a write failure, restore the raw pre-import values. */
export function commitProgressImport({ storage = globalThis.localStorage, plan } = {}) {
  assertStorage(storage);
  if (!plan?.complete || !Array.isArray(plan.attempts) || !Array.isArray(plan.sessions)) throw new TypeError("Um plano completo de importação é obrigatório.");
  const keys = [PROGRESS_STORAGE_KEY, SESSION_HISTORY_KEY];
  const before = new Map(keys.map((key) => [key, storage.getItem(key)]));
  if (!isRecord(plan.expectedRaw) || !hasExactKeys(plan.expectedRaw, ["progress", "sessions"])) throw new TypeError("O plano precisa incluir o snapshot local usado para preparar o resumo.");
  if (before.get(PROGRESS_STORAGE_KEY) !== plan.expectedRaw.progress || before.get(SESSION_HISTORY_KEY) !== plan.expectedRaw.sessions) {
    throw new Error("O progresso local mudou durante a importação. Selecione o arquivo novamente e revise o resumo atualizado.");
  }
  const attempted = [];
  const values = [JSON.stringify({ schemaVersion: 1, attempts: plan.attempts }), JSON.stringify({ schemaVersion: 1, sessions: plan.sessions })];
  try {
    for (let i = 0; i < keys.length; i += 1) { attempted.push(keys[i]); storage.setItem(keys[i], values[i]); }
  } catch (cause) {
    const rollbackFailures = [];
    for (const key of attempted.reverse()) {
      try {
        const previous = before.get(key);
        if (previous === null) storage.removeItem(key);
        else storage.setItem(key, previous);
      } catch (error) { rollbackFailures.push({ key, error }); }
    }
    if (rollbackFailures.length) {
      const names = rollbackFailures.map(({ key }) => key).join(", ");
      const error = new Error(`A gravação falhou e o rollback também falhou. Estado parcial possível nas chaves: ${names}. Não repita a importação antes de conferir o progresso.`, { cause });
      error.partialKeys = rollbackFailures.map(({ key }) => key);
      throw error;
    }
    throw new Error("Não foi possível gravar o backup. Os dados anteriores foram restaurados.", { cause });
  }
  return clone(plan.summary);
}

function parseEnvelope(serialized, field, validate) {
  let value;
  try { value = JSON.parse(serialized); } catch (error) { throw new TypeError(`O progresso local ${field} não contém JSON válido.`, { cause: error }); }
  if (!isRecord(value) || !hasExactKeys(value, ["schemaVersion", field]) || value.schemaVersion !== 1 || !Array.isArray(value[field])) throw new TypeError(`O envelope local ${field} é incompatível.`);
  validate(value[field]);
  return value[field];
}

function validateAttempts(attempts) {
  for (const item of attempts) {
    if (!isRecord(item) || !hasExactKeys(item, ATTEMPT_KEYS) || !TOPICS.has(item.topic)
      || !EXERCISE_DIFFICULTIES.includes(item.difficulty) || typeof item.isCorrect !== "boolean" || !isCanonicalUtc(item.recordedAt)) {
      throw new TypeError("Uma tentativa V1 está malformada ou usa um domínio não suportado.");
    }
  }
}

function validateSessions(sessions) {
  if (!Array.isArray(sessions)) throw new TypeError("A lista de sessões V2 está malformada.");
  const ids = new Set();
  for (const session of sessions) {
    if (!isRecord(session) || !hasExactKeys(session, SESSION_KEYS) || typeof session.id !== "string" || !session.id.trim() || ids.has(session.id)
      || !isCanonicalUtc(session.startedAt) || (session.endedAt !== null && !isCanonicalUtc(session.endedAt))
      || !["incomplete", "completed"].includes(session.status) || (session.status === "completed" && session.endedAt === null)
      || !Array.isArray(session.topics) || !Array.isArray(session.results)) throw new TypeError("Uma sessão V2 está malformada.");
    ids.add(session.id);
    if (session.format === "exercise") {
      if (!session.topics.length || new Set(session.topics).size !== session.topics.length || session.topics.some(topic => !TOPICS.has(topic))
        || !EXERCISE_DIFFICULTIES.includes(session.difficulty)
        || !((session.mode === "fixed" && Number.isInteger(session.plannedCount) && session.plannedCount > 0)
          || (session.mode === "continuous" && session.plannedCount === null))) throw new TypeError("Os campos de uma sessão de exercícios são incompatíveis.");
      for (const result of session.results) {
        if (!isRecord(result) || !hasExactKeys(result, ["topic", "isCorrect", "recordedAt"])
          || !session.topics.includes(result.topic) || typeof result.isCorrect !== "boolean" || !isCanonicalUtc(result.recordedAt)) throw new TypeError("Um resultado de exercício está malformado.");
      }
    } else if (session.format === "simulation") {
      if (canonical(session.topics) !== canonical(["guided-simulation"]) || session.difficulty !== null
        || session.mode !== "single-hand" || session.plannedCount !== 1) throw new TypeError("Os campos de uma sessão de simulação são incompatíveis.");
      for (const result of session.results) {
        if (!isRecord(result) || !hasExactKeys(result, ["outcome", "recordedAt"])
          || !["showdown", "uncontested", "complete"].includes(result.outcome) || !isCanonicalUtc(result.recordedAt)) throw new TypeError("Um resultado de simulação está malformado.");
      }
    } else throw new TypeError("Formato de sessão V2 não suportado.");
  }
}

function completePlan(attempts, sessions, expectedRaw, summary) { return { complete: true, attempts: clone(attempts), sessions: clone(sessions), expectedRaw: expectedRaw ? clone(expectedRaw) : null, summary: clone(summary) }; }
function attemptIdentity(item) { return JSON.stringify([item.topic, item.difficulty, item.isCorrect, item.recordedAt]); }
function summarizeSession(session) { return { format: session.format, status: session.status, topics: [...session.topics], results: session.results.length, startedAt: session.startedAt, endedAt: session.endedAt }; }
function sameSessionContent(left, right) { const { id: _leftId, ...leftContent } = left; const { id: _rightId, ...rightContent } = right; return canonical(leftContent) === canonical(rightContent); }
function uniqueImportedId(id, known) { let suffix = 1; let candidate = `${id}-backup-copy-${suffix}`; while (known.has(candidate)) candidate = `${id}-backup-copy-${++suffix}`; return candidate; }
function isCanonicalUtc(value) { return typeof value === "string" && value.endsWith("Z") && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value; }
function hasExactKeys(value, keys) { return Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key)); }
function isRecord(value) { return Boolean(value && typeof value === "object" && !Array.isArray(value)); }
function canonical(value) { if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`; if (isRecord(value)) return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}`; return JSON.stringify(value); }
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function assertStorage(storage) { if (!storage || typeof storage.getItem !== "function" || typeof storage.setItem !== "function" || typeof storage.removeItem !== "function") throw new TypeError("storage must implement getItem, setItem, and removeItem."); }
