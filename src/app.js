import {
  createPracticeSession,
  createProgressStore,
  getPracticeSessionOptions,
  getRecommendedLearningPath,
  gradeExercise,
  nextExercise,
} from "./learning/index.js";
import { renderMarkdown } from "./markdown-renderer.js";

const CATEGORY_LABELS = {
  "high-card": "Carta alta", "one-pair": "Um par", "two-pair": "Dois pares",
  "three-of-a-kind": "Trinca", straight: "Sequência", flush: "Flush",
  "full-house": "Trinca e par (full house)", "four-of-a-kind": "Quadra",
  "straight-flush": "Sequência do mesmo naipe (straight flush)",
};
const TOPIC_LABELS = {
  "identify-category": "Identificar combinações",
  "order-categories": "Ordenar combinações",
  "compare-hands": "Comparar mãos",
  "best-five": "Escolher as melhores cinco cartas",
};
const DIFFICULTY_LABELS = { beginner: "Iniciante", intermediate: "Intermediário", advanced: "Avançado" };
const SUIT_LABELS = { clubs: "paus", diamonds: "ouros", hearts: "copas", spades: "espadas" };
const RANK_LABELS = { 11: "valete", 12: "dama", 13: "rei", 14: "ás" };

const elements = {
  views: [...document.querySelectorAll(".app-view")],
  viewButtons: [...document.querySelectorAll("[data-view-button]")],
  pathList: document.querySelector("#path-list"),
  modulePanel: document.querySelector("#module-panel"),
  configForm: document.querySelector("#session-config"),
  topicOptions: document.querySelector("#topic-options"),
  difficulty: document.querySelector("#difficulty-select"),
  mode: document.querySelector("#mode-select"),
  countRow: document.querySelector("#count-row"),
  count: document.querySelector("#count-input"),
  sessionMessage: document.querySelector("#session-message"),
  exercisePanel: document.querySelector("#exercise-panel"),
  exerciseTopic: document.querySelector("#exercise-topic"),
  exerciseCount: document.querySelector("#exercise-count"),
  prompt: document.querySelector("#exercise-prompt"),
  answerForm: document.querySelector("#answer-form"),
  answerOptions: document.querySelector("#answer-options"),
  submitAnswer: document.querySelector("#submit-answer"),
  nextExercise: document.querySelector("#next-exercise"),
  endSession: document.querySelector("#end-session"),
  feedback: document.querySelector("#answer-feedback"),
  progressList: document.querySelector("#progress-list"),
  progressMessage: document.querySelector("#progress-message"),
  resetProgress: document.querySelector("#reset-progress"),
};

let currentSession = null;
let currentExercise = null;
let answered = false;
let progressStore = null;

function getStore() {
  if (!progressStore) progressStore = createProgressStore();
  return progressStore;
}

function showView(viewName) {
  for (const view of elements.views) view.hidden = view.id !== `${viewName}-view`;
  for (const button of elements.viewButtons) button.setAttribute("aria-pressed", String(button.dataset.viewButton === viewName));
  if (viewName === "progress") renderProgress();
  document.querySelector(`#${viewName}-title`)?.focus({ preventScroll: true });
}

function renderPath() {
  const path = getRecommendedLearningPath();
  for (const module of path) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "path-button";
    button.dataset.moduleId = module.id;
    button.setAttribute("aria-pressed", "false");
    const label = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = module.title;
    const subtitle = document.createElement("small");
    subtitle.textContent = module.canStartAt ? "Disponível para começar" : "Na sequência recomendada";
    label.append(title, subtitle);
    button.append(label);
    button.addEventListener("click", () => openModule(module.id));
    item.append(button);
    elements.pathList.append(item);
  }
  openModule("m01");
}

async function openModule(moduleId) {
  const module = getRecommendedLearningPath().find(({ id }) => id === moduleId);
  if (!module) return;
  for (const button of elements.pathList.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.moduleId === moduleId));
  }
  elements.modulePanel.replaceChildren(makeTextElement("p", "Carregando conteúdo…", "loading-message"));
  try {
    const paths = [module.introductionPath, module.contentPath].filter(Boolean);
    const responses = await Promise.all(paths.map((path) => fetch(path)));
    if (responses.some((response) => !response.ok)) throw new Error("Não foi possível carregar este conteúdo.");
    const markdown = (await Promise.all(responses.map((response) => response.text()))).join("\n\n");
    elements.modulePanel.innerHTML = renderMarkdown(markdown);
    elements.modulePanel.scrollTop = 0;
  } catch (error) {
    elements.modulePanel.replaceChildren(makeTextElement("p", `${error.message} Confira se o Poker101 está sendo servido por um servidor local ou hospedagem estática.`, "message"));
  }
}

function renderSessionOptions() {
  const catalog = getPracticeSessionOptions();
  for (const topic of catalog) {
    const label = document.createElement("label");
    label.className = "topic-option";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "topics";
    checkbox.value = topic.id;
    checkbox.checked = topic.id === "identify-category";
    const text = document.createElement("span");
    text.textContent = TOPIC_LABELS[topic.id] ?? topic.label;
    label.append(checkbox, text);
    elements.topicOptions.append(label);
  }
  const difficulties = catalog[0]?.difficulties ?? [];
  for (const difficulty of difficulties) {
    const option = document.createElement("option");
    option.value = difficulty;
    option.textContent = DIFFICULTY_LABELS[difficulty] ?? difficulty;
    elements.difficulty.append(option);
  }
}

function syncModeFields() {
  const continuous = elements.mode.value === "continuous";
  elements.count.disabled = continuous;
  elements.countRow.hidden = continuous;
}

function startSession(event) {
  event.preventDefault();
  elements.sessionMessage.textContent = "";
  const topics = [...elements.topicOptions.querySelectorAll("input:checked")].map((input) => input.value);
  const mode = elements.mode.value;
  const options = { topics, difficulty: elements.difficulty.value, mode };
  if (mode === "fixed") options.count = Number(elements.count.value);
  try {
    currentSession = createPracticeSession(options);
    elements.exercisePanel.hidden = false;
    showNextExercise();
  } catch (error) {
    elements.sessionMessage.textContent = error.message;
  }
}

function showNextExercise() {
  const result = nextExercise(currentSession);
  if (!result.exercise) {
    currentSession = null;
    currentExercise = null;
    elements.exercisePanel.hidden = true;
    elements.sessionMessage.textContent = "Sessão concluída. Você pode configurar outra sessão quando quiser.";
    elements.configForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  currentExercise = result.exercise;
  answered = false;
  elements.prompt.textContent = currentExercise.prompt;
  elements.exerciseTopic.textContent = TOPIC_LABELS[currentExercise.topic] ?? currentExercise.topic;
  elements.exerciseCount.textContent = currentSession.mode === "fixed"
    ? `Exercício ${currentSession.generatedCount} de ${currentSession.count}`
    : `Exercício ${currentSession.generatedCount} · sessão contínua`;
  elements.feedback.hidden = true;
  elements.feedback.className = "feedback";
  elements.feedback.replaceChildren();
  elements.submitAnswer.disabled = false;
  elements.submitAnswer.hidden = false;
  elements.nextExercise.hidden = true;
  renderAnswerOptions(currentExercise);
  elements.exercisePanel.hidden = false;
  elements.prompt.focus({ preventScroll: true });
}

function renderAnswerOptions(exercise) {
  elements.answerOptions.replaceChildren();
  if (exercise.type === "identify-category") {
    const group = makeFieldset("Escolha a categoria da mão");
    for (const category of exercise.options) {
      const label = makeChoiceLabel(category, CATEGORY_LABELS[category] ?? category, "radio", "answer-category");
      group.append(label);
    }
    elements.answerOptions.append(group);
  } else if (exercise.type === "order-categories") {
    const group = makeFieldset("Ordene da mais fraca para a mais forte");
    exercise.scenario.categories.forEach((category, index) => {
      const label = document.createElement("label");
      label.className = "answer-option";
      const text = document.createElement("span");
      text.textContent = `Posição ${index + 1}`;
      const select = document.createElement("select");
      select.name = "ordered-category";
      select.setAttribute("aria-label", `Categoria na posição ${index + 1}`);
      const empty = document.createElement("option");
      empty.value = "";
      empty.textContent = "Selecione uma categoria";
      select.append(empty);
      for (const choice of exercise.scenario.categories) {
        const option = document.createElement("option");
        option.value = choice;
        option.textContent = CATEGORY_LABELS[choice] ?? choice;
        select.append(option);
      }
      label.append(text, select);
      group.append(label);
    });
    elements.answerOptions.append(group);
  } else if (exercise.type === "compare-hands") {
    const group = makeFieldset("Quem vence?");
    const choices = [["playerA", "Jogador A"], ["tie", "Empate"], ["playerB", "Jogador B"]];
    for (const [value, label] of choices) group.append(makeChoiceLabel(value, label, "radio", "answer-outcome"));
    elements.answerOptions.append(group);
  } else if (exercise.type === "best-five") {
    const group = makeFieldset("Selecione exatamente cinco cartas");
    group.classList.add("card-choices");
    for (const card of exercise.scenario.cards) {
      const label = makeChoiceLabel(`${card.rank}:${card.suit}`, formatCard(card), "checkbox", "selected-card");
      label.classList.add("answer-option--card");
      group.append(label);
    }
    elements.answerOptions.append(group);
  }
}

function makeFieldset(legendText) {
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = legendText;
  fieldset.append(legend);
  return fieldset;
}

function makeChoiceLabel(value, text, type, name) {
  const label = document.createElement("label");
  label.className = "answer-option";
  const input = document.createElement("input");
  input.type = type;
  input.name = name;
  input.value = value;
  const caption = document.createElement("span");
  caption.textContent = text;
  label.append(input, caption);
  return label;
}

function submitAnswer(event) {
  event.preventDefault();
  if (!currentExercise || answered) return;
  const response = readResponse(currentExercise);
  const grade = gradeExercise(currentExercise, response);
  answered = true;
  elements.submitAnswer.disabled = true;
  elements.submitAnswer.hidden = true;
  elements.nextExercise.hidden = false;
  elements.feedback.hidden = false;
  elements.feedback.className = `feedback${grade.isCorrect ? "" : " is-wrong"}`;
  const heading = makeTextElement("strong", grade.isCorrect ? "Resposta correta" : "Vamos revisar");
  const explanation = makeTextElement("p", grade.explanation);
  elements.feedback.replaceChildren(heading, explanation);
  if (!grade.isCorrect) {
    const correct = makeTextElement("p", `Resposta válida: ${formatCorrectAnswer(grade.correctAnswer)}`, "correct-answer");
    elements.feedback.append(correct);
  }
  try {
    getStore().recordResult({ exercise: currentExercise, isCorrect: grade.isCorrect });
  } catch (error) {
    const saveError = makeTextElement("p", `Resposta corrigida, mas não foi possível salvar o progresso: ${error.message}`, "message");
    elements.feedback.append(saveError);
  }
}

function readResponse(exercise) {
  if (exercise.type === "identify-category") {
    return { category: elements.answerOptions.querySelector("input[name='answer-category']:checked")?.value };
  }
  if (exercise.type === "order-categories") {
    return { orderedCategories: [...elements.answerOptions.querySelectorAll("select[name='ordered-category']")].map((select) => select.value) };
  }
  if (exercise.type === "compare-hands") {
    return { outcome: elements.answerOptions.querySelector("input[name='answer-outcome']:checked")?.value };
  }
  return { selectedCards: [...elements.answerOptions.querySelectorAll("input[name='selected-card']:checked")].map((input) => {
    const [rank, suit] = input.value.split(":");
    return { rank: Number(rank), suit };
  }) };
}

function formatCorrectAnswer(answer) {
  if (Object.hasOwn(answer, "category")) return CATEGORY_LABELS[answer.category] ?? answer.category;
  if (Object.hasOwn(answer, "orderedCategories")) return answer.orderedCategories.map((id) => CATEGORY_LABELS[id] ?? id).join(" → ");
  if (Object.hasOwn(answer, "outcome")) return ({ playerA: "Vitória do jogador A", playerB: "Vitória do jogador B", tie: "Empate" })[answer.outcome];
  if (Object.hasOwn(answer, "selectedCards")) return answer.selectedCards.map(formatCard).join(" · ");
  return "";
}

function formatCard({ rank, suit }) {
  const rankLabel = RANK_LABELS[rank] ?? String(rank);
  return `${capitalize(rankLabel)} de ${SUIT_LABELS[suit] ?? suit}`;
}

function renderProgress() {
  elements.progressMessage.textContent = "";
  elements.progressList.replaceChildren();
  try {
    const progress = getStore().getProgress();
    const modules = getPracticeSessionOptions();
    for (const topic of modules) {
      const counts = progress.byTopic[topic.id] ?? { attempts: 0, correct: 0, incorrect: 0 };
      const item = document.createElement("div");
      item.className = "progress-item";
      const label = document.createElement("div");
      label.append(makeTextElement("strong", TOPIC_LABELS[topic.id] ?? topic.label));
      label.append(makeTextElement("small", `${counts.attempts} ${counts.attempts === 1 ? "tentativa" : "tentativas"}`));
      const values = makeTextElement("span", `${counts.correct} acertos · ${counts.incorrect} erros`, "progress-counts");
      item.append(label, values);
      elements.progressList.append(item);
    }
    if (progress.attempts.length === 0) elements.progressMessage.textContent = "Ainda não há tentativas registradas. Faça uma sessão de treino para começar.";
  } catch (error) {
    elements.progressMessage.textContent = `Não foi possível ler o progresso local: ${error.message}`;
  }
}

function resetProgress() {
  if (!window.confirm("Reiniciar o progresso salvo neste navegador? Esta ação não pode ser desfeita.")) return;
  try {
    getStore().reset();
    renderProgress();
    elements.progressMessage.textContent = "Progresso reiniciado neste navegador.";
  } catch (error) {
    elements.progressMessage.textContent = `Não foi possível reiniciar o progresso: ${error.message}`;
  }
}

function makeTextElement(tagName, text, className = "") {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

function capitalize(value) { return value.charAt(0).toUpperCase() + value.slice(1); }

for (const button of elements.viewButtons) button.addEventListener("click", () => showView(button.dataset.viewButton));
elements.configForm.addEventListener("submit", startSession);
elements.mode.addEventListener("change", syncModeFields);
elements.answerForm.addEventListener("submit", submitAnswer);
elements.nextExercise.addEventListener("click", showNextExercise);
elements.endSession.addEventListener("click", () => {
  currentSession = null;
  currentExercise = null;
  elements.exercisePanel.hidden = true;
  elements.sessionMessage.textContent = "Sessão encerrada. Você pode configurar outra quando quiser.";
});
elements.resetProgress.addEventListener("click", resetProgress);
syncModeFields();
renderSessionOptions();
renderPath();
