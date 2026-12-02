# Learning Engine — exercícios e sessões

Este módulo gera ocorrências de treino e não depende da interface. O ponto de entrada é `index.js`; os exercícios usam a Poker Engine e os cálculos de probabilidade.

## API

- `getExerciseOptions()` lista seis tópicos (mãos, probabilidades e decisões pré-flop) e as faixas `beginner`, `intermediate` e `advanced`.
- `generateExercise({ topic, difficulty, category?, random? })` cria uma ocorrência. `category` é opcional e só se aplica a `identify-category`, permitindo que a sessão controle cobertura. `random` é opcional e pode ser injetado como fonte pseudoaleatória para verificações repetíveis.
- `getPracticeSessionOptions()` expõe o catálogo atual de tópicos/faixas usado na configuração das sessões.
- `createPracticeSession({ topics, difficulty, mode, count?, random? })` cria uma sessão em memória. `mode` é `fixed` (exige quantidade positiva) ou `continuous` (não aceita quantidade). `nextExercise(session)` retorna `{ exercise, session }`; no modo `fixed`, depois da quantidade solicitada `exercise` passa a ser `null`.
- `createProgressStore({ storage?, now? })` fornece `recordResult({ exercise, isCorrect, recordedAt? })`, `getProgress()` e `reset()`. Usa `localStorage` por padrão e aceita adaptador injetável para ambientes isolados. `getProgress()` retorna `attempts` e `byTopic` com contagens de tentativas, acertos e erros.
- `createSessionHistoryStore({ storage?, now? })` registra sessões de exercícios e simulação no envelope versionado `poker101.sessions.v2`, mantendo-o separado do progresso V1.
- `buildProgressBackup({ progressStore, sessionHistoryStore, exportedAt? })` cria um payload JSON versionado para exportação; retorna `null` quando ambos os stores não têm dados.
- `parseProgressBackup`, `readLocalProgress`, `buildProgressImportPlan` e `commitProgressImport` validam e restauram backups V1/V2; planejamento é sem efeitos colaterais e o commit confere que storage não mudou desde o resumo, com rollback best-effort em falha.
- `getRecommendedLearningPath({ startAt? })` retorna o percurso disponível M00–M11. M00 e M01 são páginas separadas; M06–M09 introduzem regras V2, M10 probabilidades e M11 decisões pré-flop iniciais.

Tópicos: `identify-category`, `order-categories`, `compare-hands`, `best-five`, `probabilities` e `strategy-decision`. Cada exercício declara `topic`, `difficulty`, `type`, `prompt`, `scenario`, `options` quando aplicável e `answerKey`.

A ocorrência inclui `topic`, `difficulty`, `type`, `prompt`, `scenario`, `options` quando aplicável e `answerKey`. A resposta esperada fica nos dados para permitir correção posterior, mas este módulo não avalia respostas enviadas pela pessoa nem produz feedback. Cada ocorrência contém os dados necessários para reprodução exata; nenhum seed ou estado histórico é necessário.

Sessões não persistem estado entre recargas. Em cada ciclo, a sessão oferece uma ocorrência de cada tópico selecionado em ordem embaralhada; para `identify-category`, percorre todas as categorias disponíveis na dificuldade antes de repetir. Sessões curtas cobrem somente o início desses ciclos. A sessão mantém a fila isolada em memória e não altera o catálogo.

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
