# Registro de iterações — Poker101

## I-18 — Clareza dos resultados da simulação e da navegação de módulos

- **Objetivo:** melhorar a clareza da aprendizagem ao mostrar as combinações no fim da simulação e alinhar os identificadores dos módulos na navegação e no conteúdo.
- **Situação:** encerrada em 2026-12-05.
- **Tickets selecionados:** T-027 — Identificar combinações ao final da simulação (prioridade 27, nível normal) e T-028 — Sincronizar numeração da navegação lateral com os módulos (prioridade 28, nível simples), nessa ordem; sem dependências.
- **Justificativa:** T-027 foi priorizado para iniciar I-18; Product Owner aprovou incluir T-028 em seguida como prioridade 28.
- **Etapa atual:** encerrada; todos os tickets selecionados foram concluídos.
- **Implementação e verificação de T-028:** a navegação exibe os identificadores M00–M11 ao lado dos títulos. CA1 passou por inspeção do mapeamento entre IDs e rótulos. `node --test` passou (68/68); `node --check src/app.js` e `git diff --check` passaram.
- **Ordem executada:** por solicitação explícita do Product Owner, T-028 foi implementado antes da revisão visual pendente de T-027. O desvio da sequência 27–28 foi autorizado em 2026-12-05.
- **Tickets concluídos:** T-027 (CA1–CA5 passaram nos testes/inspeção do implementador e foram aprovados pelo Product Owner); T-028 (CA1 passou e foi aprovado pelo Product Owner).
- **Verificações:** suíte `node --test` passou com 68 testes; `node --check src/app.js` e `git diff --check` passaram. A revisão visual automatizada não foi possível; o Product Owner revisou e aprovou o resultado de T-027.
- **Desvio da prioridade:** T-028 foi executado antes da revisão visual de T-027 a pedido do Product Owner; registrado e aprovado.
- **Resultado:** DoD satisfeito para T-027 e T-028. Sem publicação ou release.
- **Tickets incompletos:** nenhum.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** complemento de R-16 para exibir categorias ao fim do showdown; R-21 e T-028 adicionados à iteração após aprovação do Product Owner.
- **Resultado de fechamento:** iteração concluída; DoD satisfeito. Nenhuma publicação, release ou push realizado.
- **Próximo passo:** alinhar com o Product Owner o escopo e as prioridades antes de planejar I-19.

## I-17 — Preferência de tema da interface

- **Objetivo:** permitir escolher tema claro, escuro ou acompanhar a preferência do sistema.
- **Situação:** encerrada em 2026-12-05.
- **Ticket selecionado:** T-026 — Preferência de tema claro, escuro ou sistema (nível normal; prioridade normal, próximo da fila/26; marco sem atribuição).
- **Tickets concluídos:** T-026 — implementação e verificações CA1–CA5 concluídas; Product Owner acessou a aplicação e aprovou o resultado. Evidências em [`tickets/T-026.md`](tickets/T-026.md).
- **Tickets incompletos:** nenhum.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade aprovada:** nenhum; T-026 era a posição 26, próximo ticket da fila, e foi o único selecionado.
- **Decisões relevantes:** sem atribuição a marco; a aparência é salva separadamente no navegador e, se o armazenamento estiver indisponível, a interface continua acompanhando o sistema.
- **Resultado:** DoD de T-026 satisfeito. Nenhum release ou publicação realizado.
- **Próximo passo:** alinhar escopo/prioridade com Product Owner antes de planejar I-18.

## I-16 — Importação validada de progresso

- **Objetivo:** importar um backup Poker101 validado, permitindo mesclar/substituir e resolver colisões de sessões explicitamente.
- **Situação:** encerrada em 2026-12-02.
- **Ticket selecionado:** T-025 (prioridade 25, nível normal).
- **Justificativa:** T-025 é o único ticket aberto na sequência V2 aprovada; T-024, sua dependência direta, está concluído. Não há outro item priorizado que amplie o lote sem criar escopo novo.
- **Decisões:** oferecer mesclar/substituir com resumo e confirmação; deduplicar tentativas V1 exatamente iguais; em sessões V2 com mesmo ID e conteúdo divergente, perguntar por sessão entre manter local, usar backup ou conservar ambas em registro separado com ID novo. Esta resolução segue a autorização explícita para autonomia e a preferência manifestada por perguntar em conflito.
- **Implementação:** importação local de JSON V1/V2 validado, com resumo, confirmação, substituição, mesclagem/deduplicação, revisão por conflito de sessão, proteção contra storage obsoleto e rollback em falha. Build `dev-2026.12.02.3`; material `V2`.
- **Verificações locais:** `node --test` passou (68 testes, 0 falhas); `node --check src/app.js`, `node --check src/learning/progress-import.js` e `git diff --check` passaram.
- **Validação independente:** especificação revisada e aprovada antes da implementação. Agente sem contexto aprovou CA1–CA7 e executou testes focados (11/11) e suíte (68/68); também verificou sessões conflitantes, IDs, rollback e leitura pelos stores. Fluxo visual não foi clicado em navegador real; handlers/markup foram inspecionados.
- **Tickets concluídos:** T-025; todos os critérios CA1–CA7 passaram, evidências no ticket.
- **Tickets incompletos:** nenhum.
- **Desvios de prioridade/escopo:** nenhum. I-16 continha o único ticket aberto da sequência V2.
- **Resultado:** DoD satisfeito. Nenhuma publicação, release ou commit realizado.
- **Próximo passo:** Product Owner definir próximo escopo/prioridade antes de abrir nova iteração; sequência V2 T-017–T-025 concluída.

## I-15 — Prática V2 de estratégia, sessões e exportação do progresso

- **Objetivo:** habilitar prática introdutória de estratégia V2, registrar sessões e histórico local e permitir exportar esse progresso para backup.
- **Situação:** encerrada em 2026-12-02.
- **Tickets selecionados:** T-022 (prioridade 22, normal), T-023 (prioridade 23, normal) e T-024 (prioridade 24, normal), nessa ordem.
- **Justificativa:** sequência V2 aprovada e encadeamento coerente: M11 fornece conteúdo/exercícios para as sessões V2; o histórico dessas sessões passa ao arquivo de exportação. T-023 será aditivo e manterá a chave/progresso V1 separado, sem migração.
- **Exclusão:** T-025 permanece no backlog; política de importação quando já existe progresso local aguarda decisão do Product Owner.
- **Implementação:** M11 com prática pré-flop baseada em ações legais; catálogo de exercícios ampliado com probabilidades e estratégia; histórico V2 isolado para exercícios/simulações; resumo local de sessões; exportação JSON V1/V2. Build `dev-2026.12.02.2`; material `V2`.
- **Verificações locais:** `node --test` passou (57 testes, 0 falhas); `node --check src/app.js` e `git diff --check` passaram.
- **Validação independente:** T-022, T-023 e T-024 revisados por agentes sem contexto de implementação. T-022 CA1–CA5 passaram; T-023 CA1–CA5 passaram após ajustes; T-024 CA1–CA4 passaram. Sem bloqueios. O download foi verificado por inspeção do fluxo e testes do builder, sem clique automatizado em navegador.
- **Tickets concluídos:** T-022, T-023 e T-024; todos os critérios aceitos, evidências nos arquivos dos tickets.
- **Tickets incompletos:** nenhum.
- **Desvios de prioridade/escopo:** nenhum. T-025 ficou fora por depender de decisão sobre importação quando já existe progresso local.
- **Resultado:** DoD satisfeito. Nenhuma publicação, release ou commit realizado.
- **Próximo passo:** retomar com `nexo-session`; decidir política de conflito do T-025 antes de planejar a próxima iteração.

## I-14 — Cálculos e ensino de probabilidades de poker

- **Objetivo:** entregar cálculos determinísticos de outs, odds, pot odds e equity contra mão conhecida, e ensinar esses conceitos com exemplos reproduzíveis em M10.
- **Situação:** encerrada em 2026-12-02.
- **Tickets selecionados:** T-020 (prioridade 20, normal) e T-021 (prioridade 21, normal), nessa ordem.
- **Justificativa:** sequência V2 aprovada; T-021 depende dos cálculos T-020. T-022 ficou fora por abordar estratégia básica, outro objetivo pedagógico; manter o lote focado protege a revisão matemática e didática.
- **Decisão de produto:** em 2026-12-02, Product Owner escolheu equity da primeira versão contra mão conhecida. Ranges ficam fora do escopo.
- **Limite de desempenho:** equity exata cobre flop/turn/river (até 990 runouts); pré-flop exato (1.712.304 runouts) foi excluído para não bloquear a interface local.
- **Implementação:** criada API pura para outs, odds de draw, pot odds e equity contra mão conhecida em `src/poker/probabilities.js`; adicionados M10 ao percurso, glossário, exemplos e perguntas com respostas ocultas. Equity exata limita-se ao flop/turn/river (até 990 runouts), sem pré-flop/ranges. Build `dev-2026.12.02.1`; material `V2`.
- **Verificações locais:** suíte completa `node --test` passou com 50 testes e 0 falhas; `node --check` dos módulos alterados e `git diff --check` passaram. Links PokerStars Learn de outs, pot odds e glossário abriram e foram conferidos.
- **Validação independente:** T-020 CA1–CA5 aprovados após enumeração separada confirmar 9/45, 360/990 e 371 vitórias/0 empates/619 derrotas em 990 runouts. T-021 CA1–CA4 aprovados após revisão pedagógica, recálculo, inspeção de termos/navegação e confirmação dos links. Nenhuma correção necessária.
- **Tickets concluídos:** T-020 e T-021; todos os critérios passaram, com evidências nos respectivos arquivos de ticket.
- **Tickets incompletos:** nenhum.
- **Destino dos incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** decisão do Product Owner de calcular equity contra mão conhecida; ranges ficam fora da primeira versão. Limitação técnica registrada: equity exata inicia no flop para evitar a enumeração pré-flop de 1.712.304 runouts na interface local.
- **Desvios da prioridade:** nenhum. T-020 e T-021 foram selecionados e executados na ordem aprovada; T-022 ficou para I-15 por pertencer a um objetivo didático distinto.
- **Resultado:** DoD satisfeito para ambos os tickets. Nenhuma publicação ou release realizada.
- **Próximo passo:** planejar I-15 com T-022, estratégia básica M11.

## I-13 — Simulação guiada de uma mão válida de No-Limit

- **Objetivo:** permitir que a pessoa pratique as regras No-Limit em uma mão heads-up válida, interativa e explicada, sem potes secundários.
- **Situação:** encerrada em 2026-12-01.
- **Ticket selecionado:** T-019 — prioridade 19, nível normal.
- **Justificativa de escopo:** próximo ticket da sequência V2 aprovada; dependências T-017 e T-018 concluídas.
- **Implementação:** adicionada simulação heads-up conectada ao motor No-Limit, com baralho embaralhado e fixável em teste, ações legais, oponente didático check/call, explicações, fold, progressão/all-in, showdown/empate e início de nova mão. Interface responsiva em português, política do oponente divulgada. Build `dev-2026.12.01.3`; material `V2`.
- **Verificações locais:** `node --test` passou (41 testes, 0 falhas); `node --check src/app.js`, `node --check src/simulation/guided-hand.js` e `git diff --check` passaram.
- **Validação independente:** agente sem contexto de implementação aprovou CA1–CA6. Executou 10.000 mãos aleatórias sem estado não suportado; inspeção do modelo de informação, resultados, semântica de teclado, rótulos e CSS responsivo. Automação de navegador expirou; não se afirma verificação visual renderizada.
- **Tickets concluídos:** T-019; todos os critérios CA1–CA6 passaram, com evidências em [`tickets/T-019.md`](tickets/T-019.md).
- **Tickets incompletos:** nenhum.
- **Destino dos incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma; decisões de escopo da mão heads-up e política passiva ficaram registradas antes da implementação. Identificador de build atualizado para refletir a implementação.
- **Desvios da prioridade:** nenhum; T-019 foi o próximo ticket após T-017/I-11 e T-018/I-12 na sequência V2 aprovada.
- **Resultado:** DoD satisfeito para T-019. Nenhuma publicação ou release realizada.
- **Próximo passo:** planejar I-14 seguindo T-020; resolver na especificação se os exemplos de equity usam mão conhecida ou também ranges antes de implementar.

## I-12 — Conteúdo e consulta rápida de regras V2

- **Objetivo:** ensinar em português as regras reais de No-Limit cobertas pela V2 e oferecer uma consulta rápida coerente com o motor T-017.
- **Situação:** encerrada em 2026-12-01.
- **Ticket selecionado:** T-018 — prioridade 18, nível normal.
- **Justificativa de escopo:** próximo ticket da sequência V2 aprovada; não tem dependências técnicas pendentes e prepara o conteúdo necessário à simulação T-019.
- **Implementação:** criados M06–M09, glossário V2 e consulta rápida; módulos integrados ao percurso e consulta abre como referência interna com retorno ao módulo.
- **Verificações locais:** `node --test` passou com 32 testes e 0 falhas; `node --check src/learning/learning-path.js` e `git diff --check` passaram. Links das duas referências externas foram abertos e conferidos.
- **Validação independente:** agente sem contexto de implementação aprovou CA1–CA6; revisão específica confirmou a redação sobre reabertura cumulativa conforme TDA 49-A.
- **Tickets concluídos:** T-018; todos os critérios CA1–CA6 passaram, com evidências em [`tickets/T-018.md`](tickets/T-018.md).
- **Tickets incompletos:** nenhum.
- **Destino dos incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** ajuste da fonte de versão a pedido do Product Owner após I-11: build `dev-2026.12.01.2` e material `V2`, documentado em I-11/T-016.
- **Desvios da prioridade:** nenhum; T-018 foi o primeiro ticket disponível após T-017 na sequência V2 aprovada.
- **Resultado:** DoD satisfeito para T-018. Nenhuma publicação ou release realizada.
- **Próximo passo:** planejar I-13 seguindo T-019, agora com dependências satisfeitas.

## I-11 — Motor de regras e estado de No-Limit V2

- **Objetivo:** especificar e implementar o modelo de estado e as regras de No-Limit necessárias às situações V2 válidas sem potes secundários.
- **Situação:** encerrada em 2026-12-01.
- **Ticket selecionado:** T-017 — prioridade 17, nível complexo.
- **Justificativa de escopo:** primeiro ticket na sequência V2 aprovada; isolado por envolver o núcleo de domínio e exigir especificação complexa aprovada antes do código.
- **Implementação:** novo módulo puro `src/poker/no-limit.js`, exportado por `src/poker/index.js`; API e limites documentados em `src/poker/README.md`. Inclui estado imutável, posições/blinds, ações legais, reabertura após aumentos curtos cumulativos, progressão/runout, showdown, empate, ficha ímpar, devolução de aposta não igualada e bloqueio explícito de situações com side pot.
- **Validação:** primeira revisão independente encontrou falhas em ações legais, identificação de side pot e imutabilidade. Corrigidas antes do fechamento. Revisão independente final avaliou CA1–CA7 como aprovados; testes e inspeção sem contexto de implementação.
- **Verificações:** `node --test` passou com 29 testes e 0 falhas; `node --check src/poker/no-limit.js` passou; `git diff --check` passou.
- **Tickets concluídos:** T-017; todos os critérios CA1–CA7 passaram, com evidências em [`tickets/T-017.md`](tickets/T-017.md).
- **Tickets incompletos:** nenhum.
- **Destino dos incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade:** nenhum; T-017 foi o primeiro ticket da sequência V2 aprovada.
- **Decisões e aceitação:** Product Owner aprovou a especificação complexa e autorizou execução autônoma até o fechamento em 2026-12-01. Validação independente final passou em CA1–CA7; sem publicação ou release.
- **Resultado:** DoD satisfeito para T-017. Nenhum release ou publicação realizado.
- **Próximo passo:** planejar I-12 seguindo T-018, próximo ticket da prioridade V2 aprovada.
- **Ajuste pós-fechamento:** a pedido do Product Owner, a fonte de versão única foi atualizada para build `dev-2026.12.01.2` e material `V2`; teste de versão atualizado.

## I-10 — Pendências V1 pós primeira execução

- **Objetivo:** resolver as pendências V1 aprovadas após a primeira execução, na ordem T-013–T-016.
- **Situação:** encerrada em 2026-12-01.
- **Tickets selecionados:** T-013 (simples), T-014 (normal), T-015 (normal) e T-016 (simples), na ordem aprovada pelo Product Owner em 2026-12-01.
- **Escopo:** corrigir links internos de conteúdo; criar M00 em página própria antes de M01; equilibrar cobertura de categorias no treino; identificar build da aplicação e edição do material.
- **Exclusões:** nenhum trabalho da V2 nesta iteração; planejá-la após I-10. T-016 não recebeu associação de marco de versão.
- **Tickets concluídos:** T-013 — links internos; T-014 — M00 antes de M01; T-015 — cobertura de treino; T-016 — identificação de build/material. Evidências e critérios em cada ticket; todos os critérios passaram.
- **Tickets incompletos:** nenhum.
- **Destino dos incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma após o planejamento; sequência T-013–T-016 previamente aprovada pelo Product Owner.
- **Desvios da prioridade:** nenhum.
- **Decisões e validação:** T-013 reproduzido com 404 antes do conserto; testes verificaram roteamento local e links externos. T-014 e T-015 foram validados por agente independente sem contexto de implementação; todos os CAs passaram. T-016 foi verificado por teste e inspeção estrutural. `node --test` passou com 14 testes; `node --check` e `git diff --check` passaram. Validação visual em navegador não foi possível porque o suporte automatizado não respondeu.
- **Resultado:** DoD satisfeito para T-013–T-016. Sem publicação ou release.
- **Próximo passo:** decompor os requisitos de V2 em tickets priorizáveis e então planejar a próxima iteração.

## I-09 — Correções pós primeira execução

- **Objetivo:** corrigir lacunas didáticas e fricções de leitura e treino identificadas após a primeira execução.
- **Situação:** encerrada em 2026-12-01.
- **Tickets concluídos:** T-009 — Exibir cenário do exercício “Comparar mãos”; T-010 — Completar explicações e exemplos didáticos V1; T-011 — Melhorar navegação, conferência e acesso à prática; T-012 — Simplificar ordenação e reduzir rolagem no treino. Evidências por critério nos arquivos de ticket.
- **Tickets incompletos:** nenhum.
- **Destino de tickets incompletos:** não se aplica. T-013 foi descoberto durante a validação e permanece no backlog como “a priorizar”, fora de I-09.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma após o início da iteração; os quatro tickets e sua ordem foram autorizados pelo Product Owner.
- **Desvios da prioridade aprovada:** nenhum; sequência T-009, T-010, T-011, T-012.
- **Decisões relevantes:** um agente sem contexto de implementação validou independentemente T-009–T-012; todos os critérios passaram. `node --test` passou (1 teste, 0 falhas). Links internos para `glossary.md` e `m05-best-five.md` retornam 404 e foram separados em T-013.
- **Resultado:** DoD satisfeito para T-009–T-012. Não houve publicação ou release.
- **Próximo passo:** o Product Owner prioriza T-013 ou outros itens ainda abertos no Inbox; depois, planejar novo ciclo.

## I-01 — Núcleo verificável de avaliação de mãos

- **Objetivo:** estabelecer o núcleo verificável de avaliação de mãos da V1.
- **Situação:** encerrada em 2026-12-01.
- **Tickets concluídos:** T-001 — Modelo de cartas e avaliação de mãos. Implementação e validação independente de CA1–CA7 concluídas; detalhes e evidências em [`tickets/T-001.md`](tickets/T-001.md).
- **Tickets incompletos:** nenhum.
- **Destino de tickets incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade aprovada:** nenhum; T-001 foi o único ticket selecionado.
- **Decisões relevantes:** especificação de T-001 aprovada pelo Product Owner; validação realizada por agente em contexto independente.
- **Resultado:** DoD de T-001 satisfeito. Nenhum release ou publicação realizado.
- **Próximo passo:** planejar a próxima iteração a partir do backlog aberto, respeitando a ordem de prioridade aprovada.

## I-02 — Conteúdo introdutório e glossário V1

- **Objetivo:** preparar o conteúdo introdutório de poker e o glossário V1.
- **Situação:** encerrada em 2026-12-01.
- **Tickets concluídos:** T-002 — Conteúdo introdutório e glossário. CA1–CA8 passaram na segunda validação independente; histórico e evidências em [`tickets/T-002.md`](tickets/T-002.md).
- **Tickets incompletos:** nenhum.
- **Destino de tickets incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade aprovada:** nenhum; T-002 foi o único ticket selecionado e seguiu a sequência aprovada.
- **Decisões relevantes:** a especificação foi aprovada pelo Product Owner; o conteúdo esclarece que a WPF mostra royal flush como linha separada, enquanto o Poker101 segue o agrupamento de nove categorias definido em T-001.
- **Resultado:** DoD de T-002 satisfeito. Nenhum release ou publicação realizado.
- **Próximo passo:** planejar a próxima iteração a partir do backlog aberto, respeitando a ordem de prioridade aprovada.

## I-03 — Exercícios V1 orientados a assunto e dificuldade

- **Objetivo:** implementar geração de exercícios V1 válidos e reproduzíveis, orientados ao assunto e dificuldade.
- **Situação:** encerrada em 2026-12-01.
- **Tickets concluídos:** T-003 — Exercícios V1 orientados a assunto. CA1–CA8 passaram na validação independente, com harness em memória cobrindo 72 ocorrências; evidências em [`tickets/T-003.md`](tickets/T-003.md).
- **Tickets incompletos:** nenhum.
- **Destino de tickets incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade aprovada:** nenhum; T-003 foi o único ticket selecionado e seguiu a sequência aprovada.
- **Decisões relevantes:** o Learning Engine V1 foi implementado separado da Poker Engine; ocorrências guardam os dados concretos e não dependem de seed para reprodução.
- **Resultado:** DoD de T-003 satisfeito. Nenhum release ou publicação realizado.
- **Próximo passo:** planejar a próxima iteração a partir do backlog aberto, respeitando a ordem de prioridade aprovada.

## I-04 — Correção objetiva e feedback explicativo

- **Objetivo:** implementar correção objetiva de exercícios V1 com aceitação de respostas equivalentes e feedback explicativo.
- **Situação:** encerrada em 2026-12-01.
- **Tickets concluídos:** T-004 — Correção objetiva e feedback explicativo. CA1–CA7 passaram em validação independente; evidências por critério em [`tickets/T-004.md`](tickets/T-004.md).
- **Tickets incompletos:** nenhum.
- **Destino de tickets incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade aprovada:** nenhum; T-004 foi o único ticket selecionado e seguiu a ordem aprovada.
- **Decisões relevantes:** validação Normal feita por agente sem contexto de implementação. Não há suíte/configuração de testes no repositório; verificações planejadas foram executadas em memória com Node v24.15.0, sem persistir artefatos de teste.
- **Resultado:** DoD de T-004 satisfeito. Nenhum release ou publicação realizado.
- **Próximo passo:** planejar a próxima iteração a partir do backlog aberto, respeitando a ordem de prioridade aprovada.

## I-05 — Sessões básicas de treino V1

- **Objetivo:** implementar sessões básicas de treino V1 que usem assuntos, quantidade e dificuldade selecionados.
- **Situação:** encerrada em 2026-12-01.
- **Tickets concluídos:** T-005 — Configuração de sessões de treino. CA1–CA6 passaram em validação independente; evidências por critério em [`tickets/T-005.md`](tickets/T-005.md).
- **Tickets incompletos:** nenhum.
- **Destino de tickets incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade aprovada:** nenhum; T-005 foi o único ticket selecionado e seguiu a ordem aprovada.
- **Decisões relevantes:** sessões V1 escolhem a cada geração um tópico entre os selecionados, sem balanceamento ou prevenção de repetição prometidos; sessões fixas encerram após N exercícios gerados e sessões contínuas não têm limite implícito. Validação Normal realizada por agente independente com Node v24.15.0; não há suíte de testes/configuração no repositório. A verificação contínua foi amostral (12 chamadas), sem parada automática observada.
- **Resultado:** DoD de T-005 satisfeito. Nenhum release ou publicação realizado.
- **Próximo passo:** planejar a próxima iteração a partir do backlog aberto, respeitando a ordem de prioridade aprovada.

## I-06 — Progresso local por assunto

- **Objetivo:** implementar registro, consulta e reinício do progresso por assunto no armazenamento local.
- **Situação:** encerrada em 2026-12-01.
- **Tickets concluídos:** T-006 — Progresso local por assunto. CA1–CA7 passaram em validação independente; evidências por critério em [`tickets/T-006.md`](tickets/T-006.md).
- **Tickets incompletos:** nenhum.
- **Destino de tickets incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade aprovada:** nenhum; T-006 foi o único ticket selecionado e seguiu a ordem aprovada.
- **Decisões relevantes:** o storage persiste eventos mínimos versionados com tópico, dificuldade, resultado e timestamp UTC para apoiar futura análise de frequência/recência, sem implementar adaptação. A validação Normal foi feita por agente independente em adaptadores Map, sem acessar localStorage real; o primeiro harness do validador teve assertion incorreta em um cenário de setItem, corrigida e repetida com sucesso. Não há suíte/configuração de testes no repositório.
- **Resultado:** DoD de T-006 satisfeito. Nenhum release ou publicação realizado.
- **Próximo passo:** planejar a próxima iteração a partir do backlog aberto, respeitando a ordem de prioridade aprovada.

## I-07 — Percurso recomendado com início livre

- **Objetivo:** implementar o percurso recomendado da V1 e permitir qualquer módulo disponível como ponto inicial.
- **Situação:** encerrada em 2026-12-01.
- **Tickets concluídos:** T-007 — Percurso recomendado com início livre. CA1–CA3 passaram em validação independente; evidências por critério em [`tickets/T-007.md`](tickets/T-007.md).
- **Tickets incompletos:** nenhum.
- **Destino de tickets incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade aprovada:** nenhum; T-007 foi o único ticket selecionado e seguiu a ordem aprovada.
- **Decisões relevantes:** percurso V1 lista M01–M05; introdução agrega a M01, sem criar M00. Títulos visíveis seguem os cabeçalhos do conteúdo para M04/M05, mais específicos que os rótulos resumidos do PRD. A UI permanece para T-008. Validação por agente independente; não há suíte/configuração de testes no repositório.
- **Resultado:** DoD de T-007 satisfeito. Nenhum release ou publicação realizado.
- **Próximo passo:** planejar a próxima iteração a partir do backlog aberto, respeitando a ordem de prioridade aprovada.

## I-08 — Aplicação local offline e responsiva

- **Objetivo:** integrar conteúdos, exercícios, sessões, progresso e percurso em uma aplicação client-side estática, offline no servidor local e responsiva.
- **Situação:** encerrada em 2026-12-01.
- **Tickets concluídos:** T-008 — Execução local offline e interface responsiva. CA1–CA6 passaram em validação independente; evidências por critério em [`tickets/T-008.md`](tickets/T-008.md).
- **Tickets incompletos:** nenhum.
- **Destino de tickets incompletos:** não se aplica.
- **Bugs bloqueadores adicionados:** nenhum.
- **Alterações de escopo aprovadas:** nenhuma.
- **Desvios da prioridade aprovada:** nenhum; T-008 foi o único ticket selecionado e seguiu a ordem aprovada.
- **Decisões relevantes:** aplicação nativa estática sem build/dependências, servida por HTTP local simples; conteúdo, Learning Engine e progresso permanecem modulares. Validação Normal independente via Playwright headless em portas loopback temporárias; estado local de teste isolado e limpo. Offline foi verificado bloqueando requests externos no navegador, não desligando a rede do sistema. CUA/browser nativo e suíte automatizada do projeto não estavam disponíveis.
- **Resultado:** DoD de T-008 satisfeito. Nenhum release ou publicação realizado.
- **Próximo passo:** revisar o projeto e decidir próximos incrementos; todos os tickets V1 do backlog inicial T-001–T-008 estão concluídos.
