import { getExerciseOptions } from "./exercise-generator.js";

export const PROGRESS_STORAGE_KEY = "poker101.progress.v1";
const SCHEMA_VERSION = 1;

/** Create a local progress store, optionally with an isolated storage adapter. */
export function createProgressStore({ storage = globalThis.localStorage, now = () => new Date() } = {}) {
  assertStorage(storage);
  if (typeof now !== "function") throw new TypeError("now must be a function.");

  function readAttempts() {
    const serialized = storage.getItem(PROGRESS_STORAGE_KEY);
    if (serialized === null) return [];

    let envelope;
    try {
      envelope = JSON.parse(serialized);
    } catch (error) {
      throw new TypeError("Stored progress is not valid JSON.", { cause: error });
    }
    if (!envelope || typeof envelope !== "object" || Array.isArray(envelope)) {
      throw new TypeError("Stored progress envelope is malformed.");
    }
    if (envelope.schemaVersion !== SCHEMA_VERSION) {
      throw new RangeError(`Unsupported progress schema version: ${envelope.schemaVersion}`);
    }
    if (!Array.isArray(envelope.attempts) || !envelope.attempts.every(isValidAttempt)) {
      throw new TypeError("Stored progress attempts are malformed.");
    }
    return envelope.attempts;
  }

  function getProgress() {
    const attempts = readAttempts().map((attempt) => ({ ...attempt }));
    const topicCounts = new Map(getExerciseOptions().map(({ id }) => [id, zeroCounts()]));
    for (const attempt of attempts) {
      if (!topicCounts.has(attempt.topic)) topicCounts.set(attempt.topic, zeroCounts());
      const counts = topicCounts.get(attempt.topic);
      counts.attempts += 1;
      if (attempt.isCorrect) counts.correct += 1;
      else counts.incorrect += 1;
    }
    return { attempts, byTopic: Object.fromEntries(topicCounts) };
  }

  function recordResult({ exercise, isCorrect, recordedAt } = {}) {
    if (!exercise || typeof exercise !== "object") throw new TypeError("exercise is required.");
    const definition = getExerciseOptions().find(({ id }) => id === exercise.topic);
    if (!definition) throw new RangeError(`Unknown exercise topic: ${exercise.topic}`);
    if (!definition.difficulties.includes(exercise.difficulty)) {
      throw new RangeError(`Unknown exercise difficulty: ${exercise.difficulty}`);
    }
    if (typeof isCorrect !== "boolean") throw new TypeError("isCorrect must be a boolean.");

    const attempt = {
      topic: exercise.topic,
      difficulty: exercise.difficulty,
      isCorrect,
      recordedAt: normalizeTimestamp(recordedAt === undefined ? now() : recordedAt),
    };
    const attempts = readAttempts();
    attempts.push(attempt);
    storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({ schemaVersion: SCHEMA_VERSION, attempts }));
    return { ...attempt };
  }

  function reset() {
    storage.removeItem(PROGRESS_STORAGE_KEY);
  }

  return Object.freeze({ recordResult, getProgress, reset });
}

function assertStorage(storage) {
  if (!storage || typeof storage.getItem !== "function" || typeof storage.setItem !== "function" || typeof storage.removeItem !== "function") {
    throw new TypeError("storage must implement getItem, setItem, and removeItem.");
  }
}

function normalizeTimestamp(value) {
  const input = value instanceof Date ? value.toISOString() : value;
  if (typeof input !== "string" || !input.endsWith("Z") || !Number.isFinite(Date.parse(input))) {
    throw new TypeError("recordedAt must be a valid ISO 8601 UTC timestamp or Date.");
  }
  return new Date(input).toISOString();
}

function isValidAttempt(attempt) {
  return Boolean(
    attempt && typeof attempt === "object" && !Array.isArray(attempt)
    && Object.keys(attempt).length === 4
    && ["topic", "difficulty", "isCorrect", "recordedAt"].every((field) => Object.hasOwn(attempt, field))
    && typeof attempt.topic === "string" && attempt.topic.length > 0
    && typeof attempt.difficulty === "string" && attempt.difficulty.length > 0
    && typeof attempt.isCorrect === "boolean"
    && typeof attempt.recordedAt === "string"
    && attempt.recordedAt.endsWith("Z")
    && Number.isFinite(Date.parse(attempt.recordedAt))
    && new Date(attempt.recordedAt).toISOString() === attempt.recordedAt,
  );
}

function zeroCounts() { return { attempts: 0, correct: 0, incorrect: 0 }; }
