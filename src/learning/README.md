# Learning Engine — exercícios V1

Este módulo gera ocorrências de treino e não depende da interface. O ponto de entrada é `index.js`; a geração vive em `exercise-generator.js` e usa apenas as regras da Poker Engine.

## API

- `getExerciseOptions()` lista quatro tópicos e as faixas `beginner`, `intermediate` e `advanced` disponíveis para cada tópico.
- `generateExercise({ topic, difficulty, random? })` cria uma ocorrência. `random` é opcional e pode ser injetado como fonte pseudoaleatória para verificações repetíveis.
- `getPracticeSessionOptions()` expõe o catálogo atual de tópicos/faixas usado na configuração das sessões.
- `createPracticeSession({ topics, difficulty, mode, count?, random? })` cria uma sessão em memória. `mode` é `fixed` (exige quantidade positiva) ou `continuous` (não aceita quantidade). `nextExercise(session)` retorna `{ exercise, session }`; no modo `fixed`, depois da quantidade solicitada `exercise` passa a ser `null`.
- `createProgressStore({ storage?, now? })` fornece `recordResult({ exercise, isCorrect, recordedAt? })`, `getProgress()` e `reset()`. Usa `localStorage` por padrão e aceita adaptador injetável para ambientes isolados. `getProgress()` retorna `attempts` e `byTopic` com contagens de tentativas, acertos e erros.
- `getRecommendedLearningPath({ startAt? })` retorna a sequência curricular V1 M01–M05; `startAt` opcional retorna o percurso a partir de qualquer módulo V1 disponível. A introdução está associada a M01; módulos posteriores não aparecem como funcionais.

Tópicos: `identify-category`, `order-categories`, `compare-hands` e `best-five`. Cada exercício declara `topic`, `difficulty`, `type`, `prompt`, `scenario`, `options` quando aplicável e `answerKey`.

A ocorrência inclui `topic`, `difficulty`, `type`, `prompt`, `scenario`, `options` quando aplicável e `answerKey`. A resposta esperada fica nos dados para permitir correção posterior, mas este módulo não avalia respostas enviadas pela pessoa nem produz feedback. Cada ocorrência contém os dados necessários para reprodução exata; nenhum seed ou estado histórico é necessário.

Sessões não persistem estado entre recargas. Cada pedido de próximo exercício seleciona um tópico entre os selecionados e gera uma ocorrência pelo mesmo gerador; não há balanceamento prometido nem prevenção de repetição. A sessão mantém um contador isolado em memória e não altera o catálogo.

O progresso é armazenado na chave `poker101.progress.v1` como um envelope `schemaVersion: 1`. Cada tentativa guarda apenas tópico, dificuldade, resultado e timestamp UTC; os totais por tópico são calculados a partir desses eventos. Registros malformados ou versões desconhecidas geram erro em vez de serem substituídos. O reset remove somente essa chave. Os timestamps e eventos por assunto permitem futuras análises de frequência/recência, mas esta API não faz recomendações adaptativas.

```js
import { createPracticeSession, nextExercise } from "./index.js";

const session = createPracticeSession({
  topics: ["identify-category", "best-five"],
  difficulty: "beginner",
  mode: "fixed",
  count: 10,
});
const { exercise } = nextExercise(session);
```

As faixas representam complexidade didática, não frequência natural nem probabilidade de uma mão. O gerador seleciona deliberadamente categorias, situações e quantidade de elementos segundo o tópico e a faixa pedidos.

```js
import { generateExercise } from "./index.js";

const exercise = generateExercise({ topic: "identify-category", difficulty: "beginner" });
const replay = JSON.parse(JSON.stringify(exercise));
```
