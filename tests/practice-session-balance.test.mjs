import assert from "node:assert/strict";
import test from "node:test";
import { createPracticeSession, nextExercise } from "../src/learning/index.js";

const constantRandom = () => 0;

function collect(session, count) {
  return Array.from({ length: count }, () => nextExercise(session).exercise);
}

test("a topic cycle covers each selected topic before starting another", () => {
  const session = createPracticeSession({
    topics: ["identify-category", "compare-hands"],
    difficulty: "beginner",
    mode: "fixed",
    count: 6,
    random: constantRandom,
  });
  const exercises = collect(session, 6);
  assert.deepEqual(new Set(exercises.slice(0, 2).map(({ topic }) => topic)), new Set(["identify-category", "compare-hands"]));
  assert.deepEqual(new Set(exercises.slice(2, 4).map(({ topic }) => topic)), new Set(["identify-category", "compare-hands"]));
  assert.equal(session.isComplete, true);
});

test("identify-category cycles every difficulty category before repeating", () => {
  for (const difficulty of ["beginner", "intermediate", "advanced"]) {
    const session = createPracticeSession({
      topics: ["identify-category"],
      difficulty,
      mode: "fixed",
      count: 6,
      random: constantRandom,
    });
    const categories = collect(session, 6).map(({ answerKey }) => answerKey.category);
    assert.equal(new Set(categories.slice(0, 3)).size, 3);
    assert.deepEqual(new Set(categories.slice(0, 3)), new Set(categories.slice(3, 6)));
  }
});

test("continuous sessions keep balancing without imposing a fixed count", () => {
  const session = createPracticeSession({
    topics: ["identify-category", "compare-hands"],
    difficulty: "beginner",
    mode: "continuous",
    random: constantRandom,
  });
  assert.equal(session.count, null);
  assert.deepEqual(new Set(collect(session, 2).map(({ topic }) => topic)), new Set(session.topics));
  assert.equal(session.isComplete, false);
});
