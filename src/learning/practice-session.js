import { generateExercise, getExerciseOptions } from "./exercise-generator.js";

const SESSION_STATE = new WeakMap();

/** Return the current Learning Engine catalog used to configure sessions. */
export function getPracticeSessionOptions() {
  // The generator exposes a deeply frozen catalog, so callers cannot mutate
  // the shared topic definitions through the session API.
  return getExerciseOptions();
}

/** Create an in-memory practice session from currently supported topics. */
export function createPracticeSession({ topics, difficulty, mode, count, random = Math.random } = {}) {
  const catalog = getExerciseOptions();
  if (!Array.isArray(topics) || topics.length === 0) {
    throw new RangeError("topics must be a non-empty array of available topic IDs.");
  }
  if (new Set(topics).size !== topics.length) {
    throw new RangeError("topics must not contain duplicates.");
  }

  const definitions = new Map(catalog.map((item) => [item.id, item]));
  for (const topic of topics) {
    const definition = definitions.get(topic);
    if (!definition) throw new RangeError(`Unknown exercise topic: ${topic}`);
    if (!definition.difficulties.includes(difficulty)) {
      throw new RangeError(`Unknown difficulty for ${topic}: ${difficulty}`);
    }
  }

  if (mode !== "fixed" && mode !== "continuous") {
    throw new RangeError(`Unknown practice session mode: ${mode}`);
  }
  if (mode === "fixed" && (!Number.isInteger(count) || count <= 0)) {
    throw new RangeError("A fixed session requires a positive integer count.");
  }
  if (mode === "continuous" && count !== undefined) {
    throw new TypeError("A continuous session must not define count.");
  }
  if (typeof random !== "function") throw new TypeError("random must be a function.");

  const sessionTopics = Object.freeze([...topics]);
  const session = {};
  Object.defineProperties(session, {
    topics: { enumerable: true, value: sessionTopics },
    difficulty: { enumerable: true, value: difficulty },
    mode: { enumerable: true, value: mode },
    count: { enumerable: true, value: mode === "fixed" ? count : null },
    generatedCount: { enumerable: true, get: () => SESSION_STATE.get(session).generatedCount },
    isComplete: { enumerable: true, get: () => SESSION_STATE.get(session).isComplete },
  });
  Object.freeze(session);
  SESSION_STATE.set(session, {
    generatedCount: 0,
    isComplete: false,
    random,
  });
  return session;
}

/** Generate the next exercise, or return null after a fixed session is spent. */
export function nextExercise(session) {
  const state = SESSION_STATE.get(session);
  if (!state) throw new TypeError("session must be created by createPracticeSession.");
  if (state.isComplete) return { exercise: null, session };

  const topicIndex = Math.floor(nextRandom(state.random) * session.topics.length);
  const topic = session.topics[topicIndex];
  const exercise = generateExercise({ topic, difficulty: session.difficulty, random: state.random });
  state.generatedCount += 1;
  if (session.mode === "fixed" && state.generatedCount >= session.count) state.isComplete = true;
  return { exercise, session };
}

function nextRandom(random) {
  const value = random();
  if (typeof value !== "number" || value < 0 || value >= 1 || !Number.isFinite(value)) {
    throw new RangeError("random must return a number greater than or equal to 0 and less than 1.");
  }
  return value;
}
