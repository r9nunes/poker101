# Inbox — Poker101

## Triagem de feedback do Product Owner — 2026-12-01

Triagem aprovada pelo Product Owner. Os requisitos V1 aceitos foram incorporados em [`REQUIREMENTS.md`](REQUIREMENTS.md) e detalhados na fonte normativa [`docs/PRD.md`](../docs/PRD.md). T-009–T-012 foram priorizados e concluídos na I-09; T-013 permanece no backlog como “a priorizar”.

### Registrado nos requisitos V1

- **Conteúdo e termos:** reconhecer naipes/cartas por nome e símbolo; esclarecer o Ás alto e baixo; ensinar o fluxo geral e os nomes das etapas; definir *showdown*; apresentar Broadway e wheel; explicar qualitativamente a relação entre hierarquia e frequência; explicitar por que há empate e quando cartas privadas não mudam a melhor mão. Ver R-01 e R-02.
- **Exercício de comparação:** exibir cartas comunitárias e cartas privadas dos dois jogadores junto à pergunta. Ver R-03. A inspeção inicial confirmou que a interface mostrava apenas as opções “Jogador A / Empate / Jogador B”; T-009 corrigiu isso e foi concluído na I-09.
- **Interface:** levar o conteúdo do módulo ao início visível ao navegar; permitir ordenar com interação direta; revelar respostas de “Confira” somente quando solicitado; oferecer acesso à prática a partir do módulo; reduzir rolagem desnecessária em exercícios, preservando legibilidade e acessibilidade. Usar “Pergunta” e “Resposta”. Ver RF01 e RNF01 no PRD e R-07.
- **Rodadas e apostas detalhadas:** mantidas na V2, já previstas pelos M06–M09 do PRD. A V1 explica apenas o fluxo geral, sem regras detalhadas de apostas.

### Investigação concluída, sem mudança de requisito

- **Geração dos exercícios:** não há banco de exercícios consultado em runtime. A ocorrência é montada pelo gerador quando solicitada; algumas famílias usam cenários predefinidos como modelos, e outras montam cartas/categorias aleatoriamente. A sessão seleciona entre os tópicos escolhidos, sem balanceamento ou prevenção de repetição (`src/learning/README.md`, `src/learning/exercise-generator.js`).
- **Exercícios percebidos como focados em pares:** as faixas de dificuldade separam as categorias: iniciante usa carta alta, um par e dois pares; intermediário usa trinca, sequência e flush; avançado usa full house, quadra e straight flush. O treino de comparação tem dois modelos por dificuldade. A percepção foi registrada, mas não foi decidido alterar balanceamento nem escopo.
- **Exemplo M04 “naipe não desempata”:** o empate decorre de ambas as melhores mãos terem os mesmos valores A-K-J-9-8; os naipes diferentes não desempataram.
- **Exemplo M05 “sequência de cinco alta”:** em A-2-3-4-5, o Ás funciona como o valor imediatamente abaixo do 2, e o 5 é a carta mais alta da sequência.
- **Exemplo M05 sem cartas privadas:** as comunitárias já formam A-K-Q-J-10 de espadas, a sequência real mais alta possível; cartas privadas não podem melhorar essa mão, então as pessoas empatam.
- **Título “Cartas no Texas Hold’em”:** mantido. O trecho trata tanto das cartas privadas quanto das comunitárias e de seu uso geral; “distribuição” poderia sugerir somente o ato de repartir. A explicação do nome foi incluída na introdução em T-010.
- **Ás e primeira/última etapa:** o M01 já diz que o Ás é geralmente alto e só vale baixo na wheel. A introdução define pré-flop depois da distribuição das duas cartas privadas; river é a quinta carta comunitária e a quarta rodada de apostas. Um quiz futuro deve distinguir essas contagens para não chamar river de quinta rodada de apostas.

### Política editorial definida

- A política editorial aprovada para esta rodada é incluir referências complementares somente quando agregarem valor, verificando relevância e acessibilidade do link; usar os termos ingleses com equivalente em português na primeira ocorrência relevante, depois preferir português quando suficiente. Registrada em R-01 e RF01; aplicada e validada em T-010.

### Ainda sem decisão ou contexto suficiente

- Esclarecer a nota “M0 — Primeiros passos no Texas Hold’em / M1 — xx”, cujo contexto não ficou claro.
- Revisar a distribuição percebida dos exercícios após definição de prioridade para esse trabalho.

### Rastreio da triagem

- Durante o T-010, os links internos `glossary.md` e `m05-best-five.md` foram encontrados retornando 404 em execução local. O defeito foi separado em T-013 e ficou “a priorizar”, fora da I-09.
- I-09 foi encerrada após validação independente de T-009–T-012; todos os critérios passaram. Ver `nexo/ITERATIONS.md` e os registros individuais dos tickets.
- A nota “M0 — Primeiros passos no Texas Hold’em / M1 — xx” permaneceu fora do escopo da I-09 por falta de contexto.
