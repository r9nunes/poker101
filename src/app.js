import {
  createPracticeSession,
  createProgressStore,
  getPracticeSessionOptions,
  getRecommendedLearningPath,
  gradeExercise,
  nextExercise,
  createSessionHistoryStore,
  buildProgressBackup,
  parseProgressBackup,
  readLocalProgress,
  buildProgressImportPlan,
  commitProgressImport,
} from "./learning/index.js";
import { renderMarkdown } from "./markdown-renderer.js";
import { comparisonScenarioGroups } from "./ui/comparison-scenario.js";
import { resolveInternalContentLink } from "./content/content-links.js";
import { VERSION_INFO } from "./version-info.js";
import { actGuidedHand, createGuidedHand, getGuidedHandView } from "./simulation/guided-hand.js";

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
  "strategy-decision": "Decisões pré-flop",
  probabilities: "Probabilidades e pot odds",
};
const DIFFICULTY_LABELS = { beginner: "Iniciante", intermediate: "Intermediário", advanced: "Avançado" };
const SUIT_LABELS = { clubs: "paus", diamonds: "ouros", hearts: "copas", spades: "espadas" };
const SUIT_SYMBOLS = { clubs: "♣", diamonds: "♦", hearts: "♥", spades: "♠" };
const RANK_LABELS = { 11: "valete", 12: "dama", 13: "rei", 14: "ás" };

const elements = {
  themePreference: document.querySelector("#theme-preference"),
  views: [...document.querySelectorAll(".app-view")],
  viewButtons: [...document.querySelectorAll("[data-view-button]")],
  pathList: document.querySelector("#path-list"),
  modulePanel: document.querySelector("#module-panel"),
  trainHeading: document.querySelector("#train-view .page-heading"),
  configForm: document.querySelector("#session-config"),
  topicOptions: document.querySelector("#topic-options"),
  difficulty: document.querySelector("#difficulty-select"),
  mode: document.querySelector("#mode-select"),
  format: document.querySelector("#practice-format"),
  countRow: document.querySelector("#count-row"),
  count: document.querySelector("#count-input"),
  sessionMessage: document.querySelector("#session-message"),
  exercisePanel: document.querySelector("#exercise-panel"),
  exerciseTopic: document.querySelector("#exercise-topic"),
  exerciseCount: document.querySelector("#exercise-count"),
  prompt: document.querySelector("#exercise-prompt"),
  scenario: document.querySelector("#exercise-scenario"),
  answerForm: document.querySelector("#answer-form"),
  answerOptions: document.querySelector("#answer-options"),
  submitAnswer: document.querySelector("#submit-answer"),
  nextExercise: document.querySelector("#next-exercise"),
  endSession: document.querySelector("#end-session"),
  feedback: document.querySelector("#answer-feedback"),
  progressList: document.querySelector("#progress-list"),
  progressMessage: document.querySelector("#progress-message"),
  resetProgress: document.querySelector("#reset-progress"),
  simulationStatus: document.querySelector("#simulation-status"),
  simulationPlayers: document.querySelector("#simulation-players"),
  simulationPot: document.querySelector("#simulation-pot"),
  simulationBoard: document.querySelector("#simulation-board"),
  simulationActions: document.querySelector("#simulation-actions"),
  simulationFeedback: document.querySelector("#simulation-feedback"),
  simulationHistory: document.querySelector("#simulation-history"),
  newGuidedHand: document.querySelector("#new-guided-hand"),
  applicationBuild: document.querySelector("#application-build"),
  materialEdition: document.querySelector("#material-edition"),
  sessionHistory: document.querySelector("#session-history"),
  sessionEvolution: document.querySelector("#session-evolution"),
  exportBackup: document.querySelector("#export-backup"),
  importFile: document.querySelector("#import-backup-file"),
  importReview: document.querySelector("#import-review"),
  importSummary: document.querySelector("#import-summary"),
  importModes: document.querySelector("#import-modes"),
  importMerge: document.querySelector("#import-merge"),
  importReplace: document.querySelector("#import-replace"),
  importConflicts: document.querySelector("#import-conflicts"),
  confirmImport: document.querySelector("#confirm-import"),
  cancelImport: document.querySelector("#cancel-import"),
};

let currentSession = null;
let currentExercise = null;
let answered = false;
let progressStore = null;
let sessionHistoryStore = null;
let currentHistoryId = null;
let simulationRecorded = false;
let pendingImport = null;
let currentModuleId = null;
let currentGuidedHand = null;

function getStore() {
  if (!progressStore) progressStore = createProgressStore();
  return progressStore;
}
function getHistoryStore(){if(!sessionHistoryStore)sessionHistoryStore=createSessionHistoryStore();return sessionHistoryStore;}

function showView(viewName) {
  for (const view of elements.views) view.hidden = view.id !== `${viewName}-view`;
  for (const button of elements.viewButtons) button.setAttribute("aria-pressed", String(button.dataset.viewButton === viewName));
  if (viewName === "progress") renderProgress();
  if (viewName === "simulate" && !currentGuidedHand) startGuidedHand();
  document.querySelector(`#${viewName}-title`)?.focus({ preventScroll: true });
}

function startGuidedHand() {
  let historyError=null;
  if(currentHistoryId){try{getHistoryStore().finish(currentHistoryId,"incomplete");}catch(error){historyError=error.message;}currentHistoryId=null;}
  currentGuidedHand = createGuidedHand();
  try{currentHistoryId=getHistoryStore().start({format:"simulation",topics:["guided-simulation"],mode:"single-hand",plannedCount:1});}catch(error){currentHistoryId=null;historyError=error.message;}simulationRecorded=false;
  elements.simulationFeedback.textContent = historyError?`A mão pode ser jogada, mas não foi possível registrar a sessão: ${historyError}`:"Escolha uma ação legal para continuar a mão.";
  renderGuidedHand();
  if(historyError)elements.simulationFeedback.textContent=`A mão pode ser jogada, mas não foi possível registrar a sessão: ${historyError}`;
}

function renderGuidedHand() {
  const view = getGuidedHandView(currentGuidedHand);
  if((view.status==="showdown"||view.status==="complete")&&!simulationRecorded&&currentHistoryId){try{getHistoryStore().record(currentHistoryId,{outcome:view.result?.type??view.status});getHistoryStore().finish(currentHistoryId);currentHistoryId=null;simulationRecorded=true;}catch(error){elements.simulationFeedback.textContent=`Mão concluída, mas não foi possível salvar o resultado: ${error.message}`;currentHistoryId=null;simulationRecorded=true;}}
  const street = ({ preflop: "Pré-flop", flop: "Flop", turn: "Turn", river: "River" })[view.street] ?? "Mão encerrada";
  const actor = view.nextActorId === "learner" ? "Sua vez" : view.status === "showdown" ? "Showdown" : view.status === "complete" ? "Mão encerrada" : "Mão em andamento";
  elements.simulationStatus.textContent = `${street} · ${actor}`;
  elements.simulationPot.textContent = `Pote: ${view.pot} fichas · Aposta atual da rodada: ${view.currentBet}`;
  elements.simulationPlayers.replaceChildren();
  for (const player of view.players) {
    const card = document.createElement("section");
    card.className = `simulation-player${player.isLearner ? " is-learner" : ""}`;
    card.append(makeTextElement("h2", `${player.isLearner ? "Você" : "Oponente didático"} · ${player.position}`));
    card.append(makeTextElement("p", `Stack: ${player.stack} · Aposta nesta rodada: ${player.roundBet} · Estado: ${player.status === "all-in" ? "all-in" : player.status === "folded" ? "desistiu" : "na mão"}`));
    const evaluation = view.result?.type === "showdown"
      ? view.result.evaluations.find(({ id }) => id === player.id)?.evaluation
      : null;
    if (evaluation) {
      card.append(makeTextElement("p", `Combinação: ${CATEGORY_LABELS[evaluation.category]}`, "simulation-hand-category"));
    }
    card.append(renderCards(player.holeCards, player.holeCards ? "Cartas privadas" : "Cartas privadas ocultas"));
    elements.simulationPlayers.append(card);
  }
  elements.simulationBoard.replaceChildren(...renderCards(view.board, "Cartas comunitárias").childNodes);
  elements.simulationActions.replaceChildren();
  const names = { fold: "Desistir", check: "Passar", call: "Pagar", bet: "Apostar", raise: "Aumentar", "all-in": "All-in" };
  for (const action of view.actions) {
    const wrapper = document.createElement("div");
    wrapper.className = "simulation-action";
    if (action === "bet" || action === "raise") {
      const state = currentGuidedHand.state;
      const player = state.players.find(({ id }) => id === state.nextActorId);
      const input = document.createElement("input");
      input.type = "number";
      input.id = `simulation-${action}-amount`;
      input.inputMode = "numeric";
      input.min = String(action === "bet" ? state.bigBlind : state.currentBet + state.lastFullRaise);
      input.max = String(player.roundBet + player.stack);
      input.step = "1";
      input.value = input.min;
      input.setAttribute("aria-label", `${action === "bet" ? "Valor da aposta" : "Valor total do aumento na rodada"} em fichas`);
      wrapper.append(input);
    }
    const button = makeTextElement("button", names[action], `button ${action === "fold" ? "button-quiet" : "button-primary"}`);
    button.type = "button";
    button.dataset.simulationAction = action;
    wrapper.append(button);
    elements.simulationActions.append(wrapper);
  }
  const done = view.status === "showdown" || view.status === "complete" || view.status === "unsupported";
  elements.newGuidedHand.hidden = !done;
  if (view.result?.type === "showdown") {
    const tied = view.result.winners.length > 1;
    const label = tied ? `Empate: pote dividido entre ${view.result.winners.length} jogadores.` : `${view.result.winners[0] === "learner" ? "Você venceu" : "O oponente venceu"}.`;
    const evaluations = Object.fromEntries(view.result.evaluations.map(({ id, evaluation }) => [id, CATEGORY_LABELS[evaluation.category]]));
    elements.simulationFeedback.textContent = `${label} Sua combinação: ${evaluations.learner}. Combinação do oponente: ${evaluations["practice-opponent"]}. Pote: ${view.result.pot} fichas.`;
  } else if (view.result?.type === "uncontested") {
    elements.simulationFeedback.textContent = `${view.result.winners[0] === "learner" ? "Você venceu" : "O oponente venceu"} porque a outra pessoa desistiu. Pote: ${view.result.pot} fichas.`;
  } else if (view.status === "unsupported") {
    elements.simulationFeedback.textContent = "Esta mão requer um pote secundário e não pode ser apresentada como concluída.";
  }
  elements.simulationHistory.replaceChildren(...view.history.map((event) => makeTextElement("li", event.explanation)));
}

function renderCards(cards, label) {
  const group = document.createElement("div");
  group.className = "simulation-cards";
  group.setAttribute("aria-label", label);
  if (!cards) {
    group.append(makeTextElement("span", "Ocultas", "muted"));
    return group;
  }
  if (cards.length === 0) group.append(makeTextElement("span", "Ainda não distribuídas", "muted"));
  for (const card of cards) {
    const face = makeTextElement("span", `${rankSymbol(card.rank)}${SUIT_SYMBOLS[card.suit]}`);
    face.className = `playing-card${card.suit === "hearts" || card.suit === "diamonds" ? " playing-card--red" : ""}`;
    face.setAttribute("aria-label", formatCard(card));
    group.append(face);
  }
  return group;
}

function performGuidedAction(action) {
  try {
    const options = {};
    if (action === "bet" || action === "raise") {
      const value = Number(elements.simulationActions.querySelector(`#simulation-${action}-amount`)?.value);
      if (!Number.isInteger(value)) throw new Error("Informe um valor inteiro de fichas.");
      options.toAmount = value;
    }
    const previousCount = currentGuidedHand.history.length;
    currentGuidedHand = actGuidedHand(currentGuidedHand, action, options);
    const latest = currentGuidedHand.history.slice(previousCount).map(({ explanation }) => explanation).join(" ");
    elements.simulationFeedback.textContent = latest;
    renderGuidedHand();
  } catch (error) {
    elements.simulationFeedback.textContent = `Ação não aplicada: ${error.message}`;
  }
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
    const moduleCode = document.createElement("span");
    moduleCode.className = "path-module-code";
    moduleCode.textContent = module.id.toUpperCase();
    const label = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = module.title;
    const subtitle = document.createElement("small");
    subtitle.textContent = module.canStartAt ? "Disponível para começar" : "Na sequência recomendada";
    label.append(title, subtitle);
    button.append(moduleCode, label);
    button.addEventListener("click", () => openModule(module.id));
    item.append(button);
    elements.pathList.append(item);
  }
  openModule("m00");
}

async function openModule(moduleId) {
  const module = getRecommendedLearningPath().find(({ id }) => id === moduleId);
  if (!module) return;
  currentModuleId = moduleId;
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
    bindInternalContentLinks();
    elements.modulePanel.scrollTop = 0;
    addModulePracticeLink(module.practiceTopic);
    elements.modulePanel.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    elements.modulePanel.replaceChildren(makeTextElement("p", `${error.message} Confira se o Poker101 está sendo servido por um servidor local ou hospedagem estática.`, "message"));
  }
}

function bindInternalContentLinks() {
  for (const link of elements.modulePanel.querySelectorAll("a[href]")) {
    const target = resolveInternalContentLink(link.getAttribute("href"));
    if (target) link.dataset.contentTarget = target.type === "module" ? `module:${target.id}` : `reference:${target.path}`;
  }
}

elements.modulePanel.addEventListener("click", async (event) => {
  const link = event.target.closest("a[data-content-target]");
  if (!link) return;
  event.preventDefault();
  const [type, value] = link.dataset.contentTarget.split(":", 2);
  if (type === "module") {
    await openModule(value);
    return;
  }
  if (type === "reference") await openContentReference(value);
});

async function openContentReference(path) {
  const sourceModuleId = currentModuleId;
  elements.modulePanel.replaceChildren(makeTextElement("p", "Carregando referência…", "loading-message"));
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error("Não foi possível carregar esta referência.");
    elements.modulePanel.innerHTML = renderMarkdown(await response.text());
    bindInternalContentLinks();
    const back = document.createElement("button");
    back.type = "button";
    back.className = "button button-secondary module-reference-back";
    back.textContent = "Voltar ao módulo";
    back.addEventListener("click", () => openModule(sourceModuleId));
    elements.modulePanel.prepend(back);
    elements.modulePanel.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    elements.modulePanel.replaceChildren(makeTextElement("p", error.message, "message"));
  }
}

function addModulePracticeLink(topic) {
  if (!topic) return;
  const action = document.createElement("p");
  action.className = "module-practice-action";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "button button-primary";
  button.textContent = `Praticar: ${TOPIC_LABELS[topic] ?? topic}`;
  button.addEventListener("click", () => openPractice(topic));
  action.append(button);
  elements.modulePanel.append(action);
}

function openPractice(topic) {
  for (const input of elements.topicOptions.querySelectorAll("input[name='topics']")) {
    input.checked = input.value === topic;
  }
  showView("train");
  elements.configForm.scrollIntoView({ behavior: "smooth", block: "start" });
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

function syncPracticeFormat(){const exercises=elements.format.value==="exercise";elements.topicOptions.closest("fieldset").hidden=!exercises;elements.difficulty.closest(".config-row").hidden=!exercises;elements.mode.closest(".config-row").hidden=!exercises;elements.countRow.hidden=!exercises||elements.mode.value==="continuous";}

function startSession(event) {
  event.preventDefault();
  elements.sessionMessage.textContent = "";
  if(elements.format.value==="simulation") {elements.configForm.hidden=true;elements.trainHeading.hidden=true;showView("simulate");return;}
  const topics = [...elements.topicOptions.querySelectorAll("input:checked")].map((input) => input.value);
  const mode = elements.mode.value;
  const options = { topics, difficulty: elements.difficulty.value, mode };
  if (mode === "fixed") options.count = Number(elements.count.value);
  try {
    currentSession = createPracticeSession(options);
    currentHistoryId=getHistoryStore().start({format:"exercise",topics,difficulty:options.difficulty,mode,plannedCount:options.count??null});
    elements.configForm.hidden = true;
    elements.trainHeading.hidden = true;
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
    if(currentHistoryId){getHistoryStore().finish(currentHistoryId);currentHistoryId=null;}
    currentExercise = null;
    elements.exercisePanel.hidden = true;
    elements.configForm.hidden = false;
    elements.trainHeading.hidden = false;
    elements.sessionMessage.textContent = "Sessão concluída. Você pode configurar outra sessão quando quiser.";
    elements.configForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  currentExercise = result.exercise;
  answered = false;
  elements.prompt.textContent = currentExercise.prompt;
  renderExerciseScenario(currentExercise);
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
  elements.exercisePanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderExerciseScenario(exercise) {
  elements.scenario.replaceChildren();
  elements.scenario.hidden = true;
  if (exercise.type === "strategy-decision") {
    const s=exercise.scenario;
    const block=document.createElement("section"); block.className="comparison-group";
    block.append(makeTextElement("h3",`${s.position} · blinds ${s.blinds} · stack inicial ${s.stack} fichas (${s.bigBlinds} BB) · pote ${s.pot} · aposta atual ${s.currentBet} · para pagar ${s.amountToCall}`));
    block.append(makeTextElement("p",`Mesa com ${s.tableSize} lugares; stacks restantes por assento: ${s.tableStacks.map(p=>`${p.stack} fichas`).join(", ")} · ante ${s.ante}.`));
    block.append(renderCards(s.cards,"Suas cartas privadas"));
    block.append(makeTextElement("p",s.context));
    elements.scenario.append(block); elements.scenario.hidden=false; return;
  }
  if (exercise.type !== "compare-hands") return;

  for (const groupData of comparisonScenarioGroups(exercise.scenario)) {
    const group = document.createElement("section");
    group.className = "comparison-group";
    const heading = makeTextElement("h3", groupData.label);
    const cards = document.createElement("div");
    cards.className = "comparison-cards";
    for (const card of groupData.cards) {
      const face = makeTextElement("span", `${rankSymbol(card.rank)}${SUIT_SYMBOLS[card.suit]}`);
      face.className = `playing-card${card.suit === "hearts" || card.suit === "diamonds" ? " playing-card--red" : ""}`;
      face.setAttribute("aria-label", formatCard(card));
      cards.append(face);
    }
    group.append(heading, cards);
    elements.scenario.append(group);
  }
  elements.scenario.hidden = false;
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
    const list = document.createElement("ol");
    list.className = "sortable-categories";
    list.setAttribute("aria-label", "Categorias em ordem da mais fraca para a mais forte");
    const status = makeTextElement("p", "Arraste uma categoria ou use os botões para movê-la.", "visually-hidden");
    status.setAttribute("aria-live", "polite");
    const updateControls = () => {
      [...list.children].forEach((item, index) => {
        item.querySelector(".sort-position").textContent = `Posição ${index + 1}`;
        item.querySelector(".move-up").disabled = index === 0;
        item.querySelector(".move-down").disabled = index === list.children.length - 1;
      });
    };
    for (const category of exercise.scenario.categories) {
      const item = document.createElement("li");
      item.className = "sortable-category";
      item.dataset.category = category;
      item.draggable = true;
      const label = document.createElement("span");
      label.className = "sortable-category-label";
      const position = makeTextElement("small", "", "sort-position");
      const name = makeTextElement("strong", CATEGORY_LABELS[category] ?? category);
      label.append(position, name);
      const controls = document.createElement("span");
      controls.className = "sort-controls";
      const moveUp = makeTextElement("button", "↑", "move-up button button-quiet");
      moveUp.type = "button";
      moveUp.setAttribute("aria-label", `Mover ${CATEGORY_LABELS[category] ?? category} para cima`);
      moveUp.addEventListener("click", () => {
        if (item.previousElementSibling) list.insertBefore(item, item.previousElementSibling);
        updateControls();
        status.textContent = `${CATEGORY_LABELS[category] ?? category} movida para a posição ${[...list.children].indexOf(item) + 1}.`;
      });
      const moveDown = makeTextElement("button", "↓", "move-down button button-quiet");
      moveDown.type = "button";
      moveDown.setAttribute("aria-label", `Mover ${CATEGORY_LABELS[category] ?? category} para baixo`);
      moveDown.addEventListener("click", () => {
        if (item.nextElementSibling) list.insertBefore(item.nextElementSibling, item);
        updateControls();
        status.textContent = `${CATEGORY_LABELS[category] ?? category} movida para a posição ${[...list.children].indexOf(item) + 1}.`;
      });
      controls.append(moveUp, moveDown);
      item.append(label, controls);
      list.append(item);
    }
    let draggedItem = null;
    list.addEventListener("dragstart", (event) => {
      draggedItem = event.target.closest(".sortable-category");
      if (draggedItem) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", draggedItem.dataset.category);
        draggedItem.classList.add("is-dragging");
      }
    });
    list.addEventListener("dragover", (event) => {
      event.preventDefault();
      const target = event.target.closest(".sortable-category");
      if (!draggedItem || !target || target === draggedItem) return;
      const afterTarget = event.clientY > target.getBoundingClientRect().top + target.offsetHeight / 2;
      list.insertBefore(draggedItem, afterTarget ? target.nextElementSibling : target);
    });
    list.addEventListener("dragend", () => {
      draggedItem?.classList.remove("is-dragging");
      if (draggedItem) status.textContent = "Ordem atualizada.";
      draggedItem = null;
      updateControls();
    });
    group.append(list, status);
    updateControls();
    elements.answerOptions.append(group);
  } else if (exercise.type === "compare-hands") {
    const group = makeFieldset("Quem vence?");
    const choices = [["playerA", "Jogador A"], ["tie", "Empate"], ["playerB", "Jogador B"]];
    for (const [value, label] of choices) group.append(makeChoiceLabel(value, label, "radio", "answer-outcome"));
    elements.answerOptions.append(group);
  } else if (exercise.type === "strategy-decision") {
    const group=makeFieldset("Escolha uma ação");
    const labels={fold:"Desistir",check:"Passar",call:"Pagar",bet:"Apostar",raise:"Aumentar", "all-in":"All-in"};
    for(const action of exercise.options) group.append(makeChoiceLabel(action,labels[action],"radio","answer-action"));
    elements.answerOptions.append(group);
  } else if(exercise.type==="probabilities") {
    const group=makeFieldset("Equity de equilíbrio em porcentagem");const label=document.createElement("label");label.className="config-row";label.append(makeTextElement("span","Sua resposta (%)"));const input=document.createElement("input");input.type="number";input.name="answer-percentage";input.min="0";input.max="100";input.step="0.1";input.inputMode="decimal";label.append(input);group.append(label);elements.answerOptions.append(group);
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
    if(currentHistoryId)getHistoryStore().record(currentHistoryId,{topic:currentExercise.topic,isCorrect:grade.isCorrect});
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
    return { orderedCategories: [...elements.answerOptions.querySelectorAll(".sortable-category")].map((item) => item.dataset.category) };
  }
  if (exercise.type === "compare-hands") {
    return { outcome: elements.answerOptions.querySelector("input[name='answer-outcome']:checked")?.value };
  }
  if (exercise.type === "strategy-decision") return {action:elements.answerOptions.querySelector("input[name='answer-action']:checked")?.value};
  if(exercise.type==="probabilities")return {percentage:elements.answerOptions.querySelector("input[name='answer-percentage']")?.value};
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
  if (Object.hasOwn(answer,"action")) return ({fold:"Desistir",check:"Passar",call:"Pagar",bet:"Apostar",raise:"Aumentar","all-in":"All-in"})[answer.action];
  if(Object.hasOwn(answer,"percentage"))return `${answer.percentage}%`;
  return "";
}

function formatCard({ rank, suit }) {
  const rankLabel = RANK_LABELS[rank] ?? String(rank);
  return `${capitalize(rankLabel)} de ${SUIT_LABELS[suit] ?? suit}`;
}

function rankSymbol(rank) {
  return ({ 11: "J", 12: "Q", 13: "K", 14: "A" })[rank] ?? String(rank);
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
    const sessions=getHistoryStore().getHistory().slice().reverse();
    const totals=new Map();for(const s of sessions)for(const r of s.results){const key=r.topic??(s.format==="simulation"?"guided-simulation":"outro");const x=totals.get(key)??{attempts:0,correct:0,outcomes:{}};x.attempts++;if(typeof r.isCorrect==="boolean"){if(r.isCorrect)x.correct++;}else if(r.outcome)x.outcomes[r.outcome]=(x.outcomes[r.outcome]??0)+1;totals.set(key,x);}
    elements.sessionEvolution.textContent=totals.size?[...totals].map(([topic,x])=>topic==="guided-simulation"?`Simulações guiadas: ${x.attempts} mãos · ${Object.entries(x.outcomes).map(([outcome,count])=>`${outcome} ${count}`).join(", ")}`:`${TOPIC_LABELS[topic]??topic}: ${x.correct}/${x.attempts} acertos`).join(" · "):"Sem resultados de sessão registrados ainda.";
    elements.sessionHistory.replaceChildren(...sessions.map(s=>makeTextElement("li",`${s.format==="exercise"?"Exercícios":"Simulação"} · ${new Date(s.startedAt).toLocaleString("pt-BR")} · ${s.status==="completed"?"concluída":"incompleta"} · ${s.results.length} resultados`)));
  } catch (error) {
    elements.progressMessage.textContent = `Não foi possível ler o progresso local: ${error.message}`;
  }
}

function exportBackup(){
  try {const data=buildProgressBackup({progressStore:getStore(),sessionHistoryStore:getHistoryStore()});
    if(!data){elements.progressMessage.textContent="Não há progresso local para exportar.";return;}
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`poker101-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(url);elements.progressMessage.textContent="Backup baixado. O arquivo está sob seu controle e os dados continuam neste navegador; nada é enviado a um serviço externo.";
  } catch(error){elements.progressMessage.textContent=`Não foi possível exportar o progresso: ${error.message}`;}
}

async function loadProgressImport(file){
  elements.progressMessage.textContent="";
  pendingImport=null;
  elements.importReview.hidden=true;
  elements.importConflicts.replaceChildren();
  elements.confirmImport.disabled=true;
  if(!file)return;
  try{
    const backup=parseProgressBackup(await file.text());
    const current=readLocalProgress();
    pendingImport={backup,current,fileName:file.name,mode:null,conflictChoices:Object.create(null),conflicts:[],plan:null};
    elements.importReview.hidden=false;
    const hasLocalData=current.attempts.length>0||current.sessions.length>0;
    elements.importModes.hidden=!hasLocalData;
    if(!hasLocalData){pendingImport.mode="replace";renderImportPlan();}
    else elements.importSummary.textContent=`Backup válido: ${backup.progress.attempts.length} tentativas V1 e ${backup.sessions.length} sessões V2. No navegador: ${current.attempts.length} tentativas V1 e ${current.sessions.length} sessões V2. Escolha mesclar ou substituir para ver o efeito antes de confirmar.`;
  }catch(error){pendingImport=null;elements.progressMessage.textContent=`Não foi possível preparar a importação: ${error.message}`;}
}

function beginImportMode(mode){
  if(!pendingImport)return;
  pendingImport.mode=mode;pendingImport.conflictChoices=Object.create(null);pendingImport.conflicts=[];renderImportPlan();
}

function renderImportPlan(){
  if(!pendingImport?.mode)return;
  try{
    const result=buildProgressImportPlan({backup:pendingImport.backup,current:pendingImport.current,mode:pendingImport.mode,conflictChoices:pendingImport.conflictChoices});
    if(!result.complete&&pendingImport.conflicts.length===0)pendingImport.conflicts=result.conflicts;
    pendingImport.plan=result.complete?result:null;
    elements.importConflicts.replaceChildren();
    if(pendingImport.mode==="merge"&&pendingImport.conflicts.length){
      for(const [index,conflict] of pendingImport.conflicts.entries()){
        const group=makeFieldset(`Sessão em conflito ${index+1}`);
        group.append(makeTextElement("p",`Mesmo ID (${conflict.id}). Local: ${formatSessionConflict(conflict.local)}. Backup: ${formatSessionConflict(conflict.backup)}.`));
        const choices=[["local","Manter a versão local"],["backup","Usar a versão do backup"],["both","Manter ambas como sessões separadas"]];
        for(const [value,label] of choices){const choice=makeChoiceLabel(value,label,"radio",`conflict-${index}`);const input=choice.querySelector("input");input.dataset.conflictId=conflict.id;input.checked=pendingImport.conflictChoices[conflict.id]===value;group.append(choice);}
        elements.importConflicts.append(group);
      }
    }
    if(!result.complete){elements.importSummary.textContent=`Há ${result.conflicts.length} conflito(s) de sessão. Escolha uma opção para cada; nada foi gravado.`;elements.confirmImport.disabled=true;return;}
    elements.importSummary.textContent=describeImportSummary(result.summary,pendingImport.current,pendingImport.backup);
    elements.confirmImport.textContent=pendingImport.mode==="replace"?"Confirmar substituição":"Confirmar mesclagem";
    elements.confirmImport.disabled=false;
  }catch(error){pendingImport.plan=null;elements.confirmImport.disabled=true;elements.importSummary.textContent=`Não foi possível preparar o plano: ${error.message}`;}
}

function describeImportSummary(summary,current,backup){
  if(summary.mode==="replace")return `Substituirá ${current.attempts.length} tentativas V1 e ${current.sessions.length} sessões V2 por ${backup.progress.attempts.length} tentativas e ${backup.sessions.length} sessões do arquivo. A confirmação grava ambos os conjuntos, inclusive listas vazias.`;
  return `Mesclagem: ${summary.attemptsAdded} tentativas adicionadas, ${summary.attemptsDeduplicated} duplicatas V1 removidas; ${summary.sessionsAdded} sessões adicionadas, ${summary.sessionsDeduplicated} duplicatas V2 removidas, ${summary.sessionsKeptLocal} conflitos mantidos locais, ${summary.sessionsReplaced} substituídos pelo backup e ${summary.sessionsCopied} mantidos em cópias separadas.`;
}

function formatSessionConflict(session){const format=session.format==="exercise"?"Exercícios":"Simulação";const topics=session.topics.join(", ");const end=session.endedAt?new Date(session.endedAt).toLocaleString("pt-BR"):"sem encerramento";return `${format} (${topics}), ${session.status}, ${session.results} resultado(s), início ${new Date(session.startedAt).toLocaleString("pt-BR")}, fim ${end}`;}

function handleImportConflictChoice(event){
  const input=event.target.closest("input[data-conflict-id]");
  if(!input||!pendingImport)return;
  pendingImport.conflictChoices[input.dataset.conflictId]=input.value;
  renderImportPlan();
}

function confirmProgressImport(){
  if(!pendingImport?.plan)return;
  try{
    const result=commitProgressImport({plan:pendingImport.plan});
    const summary=describeImportSummary(result,pendingImport.current,pendingImport.backup);
    pendingImport=null;elements.importReview.hidden=true;elements.importFile.value="";
    renderProgress();elements.progressMessage.textContent=`Importação concluída. ${summary}`;
  }catch(error){
    if(error.message.includes("mudou durante a importação")){pendingImport=null;elements.importReview.hidden=true;elements.importFile.value="";}
    if(error.partialKeys){pendingImport=null;elements.importReview.hidden=true;elements.importFile.value="";}
    elements.progressMessage.textContent=error.message;
    if(!error.partialKeys){renderProgress();elements.progressMessage.textContent=error.message;}
  }
}

function cancelProgressImport(){
  pendingImport=null;elements.importReview.hidden=true;elements.importConflicts.replaceChildren();elements.confirmImport.disabled=true;elements.importFile.value="";
  elements.progressMessage.textContent="Importação cancelada; o progresso local não foi alterado.";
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

const THEME_STORAGE_KEY = "poker101.theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function readThemePreference() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return ["system", "light", "dark"].includes(saved) ? saved : "system";
  } catch {
    return "system";
  }
}

function applyTheme(preference) {
  const validPreference = ["system", "light", "dark"].includes(preference) ? preference : "system";
  const resolvedTheme = validPreference === "system" ? (systemTheme.matches ? "dark" : "light") : validPreference;
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.style.colorScheme = resolvedTheme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", resolvedTheme === "dark" ? "#111916" : "#12332b");
}

function saveThemePreference(preference) {
  applyTheme(preference);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // A indisponibilidade do storage não deve impedir a troca de tema nesta sessão.
  }
}

elements.themePreference.value = readThemePreference();
applyTheme(elements.themePreference.value);
elements.themePreference.addEventListener("change", () => saveThemePreference(elements.themePreference.value));
systemTheme.addEventListener("change", () => {
  if (elements.themePreference.value === "system") applyTheme("system");
});

elements.applicationBuild.textContent = `Aplicação · build ${VERSION_INFO.applicationBuild}`;
elements.materialEdition.textContent = `Material ${VERSION_INFO.materialEdition}`;
for (const button of elements.viewButtons) button.addEventListener("click", () => showView(button.dataset.viewButton));
elements.configForm.addEventListener("submit", startSession);
elements.mode.addEventListener("change", () => {syncModeFields();syncPracticeFormat();});
elements.format.addEventListener("change",syncPracticeFormat);
elements.answerForm.addEventListener("submit", submitAnswer);
elements.nextExercise.addEventListener("click", showNextExercise);
elements.endSession.addEventListener("click", () => {
  if(currentHistoryId){getHistoryStore().finish(currentHistoryId,"incomplete");currentHistoryId=null;}
  currentSession = null;
  currentExercise = null;
  elements.exercisePanel.hidden = true;
  elements.configForm.hidden = false;
  elements.trainHeading.hidden = false;
  elements.sessionMessage.textContent = "Sessão encerrada. Você pode configurar outra quando quiser.";
});
elements.resetProgress.addEventListener("click", resetProgress);
elements.exportBackup.addEventListener("click",exportBackup);
elements.importFile.addEventListener("change",event=>loadProgressImport(event.target.files?.[0]));
elements.importMerge.addEventListener("click",()=>beginImportMode("merge"));
elements.importReplace.addEventListener("click",()=>beginImportMode("replace"));
elements.importConflicts.addEventListener("change",handleImportConflictChoice);
elements.confirmImport.addEventListener("click",confirmProgressImport);
elements.cancelImport.addEventListener("click",cancelProgressImport);
elements.simulationActions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-simulation-action]");
  if (button) performGuidedAction(button.dataset.simulationAction);
});
elements.newGuidedHand.addEventListener("click", startGuidedHand);
syncModeFields();
syncPracticeFormat();
renderSessionOptions();
renderPath();
