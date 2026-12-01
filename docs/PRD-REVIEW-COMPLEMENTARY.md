# Poker101 — Revisão complementar do PRD

## 1. Objetivo

Realizar uma revisão complementar e conclusiva do PRD do Poker101, considerando as descobertas de uma avaliação independente realizada após a primeira rodada de revisão.

O objetivo é resolver questões residuais, avaliar novas recomendações e estabelecer uma linha de base suficientemente consistente para iniciar o desenvolvimento da V1.

Não se pretende repetir integralmente o processo de revisão anterior.

## 2. Entradas

- `docs/PRD.md`: PRD revisado.
- `docs/PRD-REVIEW.md`: relatório da revisão anterior, incluindo descobertas, decisões e resoluções.
- Recomendações da avaliação independente, apresentadas na seção 4 deste documento.

## 3. Diretrizes

- Preservar as decisões anteriormente aprovadas pelo Product Owner, salvo quando explicitamente reconsideradas.
- Avaliar criticamente as recomendações da avaliação independente, sem aceitá-las automaticamente.
- Identificar conflitos entre as novas recomendações e as decisões anteriores.
- Distinguir problemas efetivos de oportunidades de melhoria.
- Evitar ampliação desnecessária do escopo.
- Não antecipar especificações detalhadas dos incrementos.
- Não introduzir complexidade arquitetural sem necessidade.
- Realizar uma entrevista com o Product Owner quando houver dúvidas, conflitos ou decisões relevantes.
- Não modificar o PRD antes da aprovação das alterações.
- Utilizar o relatório de revisão existente para registrar os resultados desta rodada.

## 4. Recomendações da avaliação independente

### IND-001 — Nome do produto

**Severidade sugerida:** Baixa.

**Problema:** o PRD e o relatório de revisão ainda utilizam o nome Poker Trainer.

**Recomendação:** atualizar o nome do produto para Poker101.

**Orientação:** o nome Poker101 já foi decidido pelo Product Owner. Não é necessário reabrir essa decisão.

### IND-002 — Simplificação das situações em vez das regras

**Severidade sugerida:** Média.

**Problema:** a adoção de regras didáticas simplificadas na V2 pode levar ao ensino de comportamentos incompatíveis com as regras reais do poker e gerar retrabalho na V3.

**Recomendação:** considerar a adoção de No-Limit Texas Hold'em como modalidade de referência desde o início, utilizando na V2 um subconjunto de situações válidas que não exijam a implementação de todas as regras.

A simplificação deverá ocorrer preferencialmente nas situações apresentadas, e não na alteração das regras reais.

**Pontos para avaliação:**

- Viabilidade técnica dessa abordagem.
- Impacto sobre a complexidade da V2.
- Impacto sobre a evolução da engine.
- Restrições necessárias às situações simuladas.
- Compatibilidade com a decisão anterior DOM-001.

**Orientação:** esta recomendação reconsidera uma decisão anteriormente aprovada. Deverá ser submetida ao Product Owner.

### IND-003 — Introdução ao funcionamento do poker na V1

**Severidade sugerida:** Média.

**Problema:** a V1 ensina cartas e mãos sem estabelecer explicitamente uma visão geral do funcionamento do jogo.

**Recomendação:** acrescentar um módulo introdutório M00, contemplando:

- Objetivo do jogo.
- Cartas individuais e comunitárias.
- Visão geral das etapas de uma mão.
- Formas de vencer uma mão.
- Visão geral das apostas e ações.

O módulo deverá ser predominantemente teórico e introdutório, sem exigir a antecipação do motor de simulação ou dos exercícios de regras previstos para a V2.

**Pontos para avaliação:**

- Necessidade pedagógica do módulo.
- Possibilidade de incorporar esse conteúdo a um módulo existente.
- Impacto sobre o escopo da V1.

### IND-004 — Distribuição pedagógica dos exercícios

**Severidade sugerida:** Média.

**Problema:** a geração puramente aleatória de mãos pode produzir uma distribuição inadequada para o aprendizado, privilegiando categorias naturalmente mais frequentes.

**Recomendação:** estabelecer que a geração de exercícios deverá permitir controlar a distribuição das situações apresentadas, garantindo cobertura adequada dos conceitos e habilidades treinados.

Distinguir, quando pertinente:

- Geração orientada ao objetivo de aprendizagem.
- Geração baseada na distribuição natural das situações de jogo.

Não definir antecipadamente algoritmos, pesos ou distribuições específicas.

### IND-005 — Correção de respostas equivalentes

**Severidade sugerida:** Média.

**Problema:** determinados exercícios podem admitir múltiplas respostas objetivamente corretas.

Por exemplo, duas seleções distintas de cinco cartas podem representar mãos de força equivalente.

**Recomendação:** estabelecer que o mecanismo de correção deverá reconhecer todas as respostas válidas para a situação apresentada, incluindo combinações distintas que representem resultados equivalentes.

Avaliar a necessidade de explicitar essa condição no RF04 ou tratá-la como consequência das regras de correção.

### IND-006 — Preservação do progresso entre versões

**Severidade sugerida:** Média.

**Problema:** o PRD estabelece persistência local e evolução das estruturas de dados, mas não explicita a preservação do progresso durante atualizações da aplicação.

**Recomendação:** estabelecer que as atualizações deverão preservar o progresso registrado em versões anteriores, utilizando mecanismos de compatibilidade ou migração quando necessários.

Não exigir a implementação antecipada de um subsistema genérico de migração.

Considerar também que a preservação do progresso depende das condições de armazenamento e da origem utilizada pelo navegador.

### IND-007 — Simplicidade da reprodutibilidade

**Severidade sugerida:** Baixa.

**Problema:** o requisito de reprodução exata dos exercícios pode induzir a implementação de mecanismos excessivamente complexos.

**Recomendação:** preservar o objetivo do RNF08, privilegiando soluções simples, como o registro dos dados concretos de uma ocorrência de exercício.

Não exigir mecanismos sofisticados de reprodução histórica, versionamento de geradores ou geração determinística sem necessidade demonstrada.

**Orientação:** avaliar se é necessário modificar o PRD ou apenas registrar uma diretriz para o planejamento da V1.

### IND-008 — Prevenção de abstrações prematuras

**Severidade sugerida:** Baixa.

**Problema:** a preparação arquitetural para versões futuras pode ser interpretada como autorização para implementar antecipadamente componentes e abstrações ainda desnecessários.

**Recomendação:** estabelecer que a preparação para evoluções futuras deverá ocorrer principalmente por meio de:

- Separação adequada de responsabilidades.
- Baixo acoplamento.
- Preservação dos dados necessários.
- Facilidade de evolução e refatoração.

Evitar a implementação de componentes, abstrações e funcionalidades sem utilização na versão corrente.

### IND-009 — Referência a serviços separados

**Severidade sugerida:** Baixa.

**Problema:** o PRD menciona a possibilidade futura de serviços separados, embora a aplicação tenha sido concebida como uma solução estática, client-side e independente de backend.

**Recomendação:** avaliar a pertinência dessa referência e sua eventual remoção, evitando sugerir uma evolução arquitetural que não decorre dos objetivos atuais do produto.

Preservar a independência do núcleo em relação à interface e a possibilidade futura de uma CLI.

## 5. Plano de execução

### T01 — Avaliar as recomendações independentes

**Entrada:**

- PRD atual.
- Relatório da revisão anterior.
- Recomendações IND-001 a IND-009.

**Atividade:**

1. Ler os documentos integralmente.
2. Verificar a procedência de cada descoberta.
3. Identificar se o problema já está resolvido, parcialmente resolvido ou permanece presente.
4. Avaliar a pertinência, o impacto e a severidade de cada recomendação.
5. Identificar conflitos com decisões anteriormente aprovadas.
6. Identificar dependências entre as recomendações.
7. Avaliar alternativas de tratamento.
8. Identificar eventuais problemas residuais diretamente relacionados às recomendações analisadas.

**Saída esperada:**

Uma avaliação consolidada contendo, para cada descoberta:

- Identificador.
- Procedência da descoberta.
- Severidade revisada.
- Impacto.
- Conflitos com decisões anteriores.
- Tratamento recomendado.
- Necessidade de decisão do Product Owner.

### T02 — Preparar e realizar a entrevista

**Entrada:**

- Resultado da tarefa T01.
- Decisões anteriormente registradas.

**Atividade:**

1. Identificar questões que efetivamente necessitam de decisão.
2. Eliminar perguntas cujas respostas já estejam estabelecidas.
3. Agrupar questões relacionadas.
4. Apresentar alternativas quando houver mais de uma solução razoável.
5. Explicar resumidamente vantagens, desvantagens e impactos.
6. Apresentar uma recomendação fundamentada.
7. Registrar as respostas do Product Owner.

A entrevista deverá ser objetiva e adaptativa. Perguntas posteriores poderão ser ajustadas de acordo com as respostas anteriores.

Não realizar perguntas apenas para confirmar decisões já estabelecidas ou transferir ao Product Owner decisões técnicas que possam ser tomadas posteriormente.

**Saída esperada:**

- Decisões registradas.
- Recomendações aceitas, rejeitadas ou adiadas.
- Conflitos resolvidos.
- Questões eventualmente pendentes.

### T03 — Consolidar a proposta de alterações

**Entrada:**

- Avaliação das recomendações.
- Decisões do Product Owner.

**Atividade:**

1. Consolidar as alterações propostas.
2. Identificar as seções e requisitos afetados.
3. Verificar impactos sobre V1, V2 e V3.
4. Verificar a consistência com as decisões anteriores.
5. Identificar alterações que deverão ser tratadas somente durante os incrementos.
6. Apresentar a proposta final de alteração do PRD.

**Saída esperada:**

Uma relação objetiva das alterações propostas, contendo:

- Descoberta associada.
- Seção ou requisito afetado.
- Alteração proposta.
- Impacto sobre o escopo.
- Decisão correspondente.

**Ponto de controle:** apresentar a proposta ao Product Owner e aguardar aprovação antes de modificar o PRD.

### T04 — Atualizar os documentos

**Entrada:**

- PRD atual.
- Relatório de revisão.
- Proposta de alterações aprovada.

**Atividade:**

1. Aplicar exclusivamente as alterações aprovadas.
2. Atualizar todas as seções afetadas, preservando a consistência global.
3. Preservar o conteúdo não afetado.
4. Registrar a segunda rodada no relatório de revisão existente.
5. Preservar o histórico das descobertas e decisões anteriores.
6. Identificar decisões anteriores eventualmente substituídas, registrando a justificativa.

**Saída esperada:**

- `docs/PRD.md` atualizado.
- `docs/PRD-REVIEW.md` atualizado com a revisão complementar.

### T05 — Verificar e encerrar

**Entrada:**

- PRD atualizado.
- Relatório de revisão atualizado.
- Decisões do Product Owner.

**Atividade:**

1. Verificar a aplicação das alterações aprovadas.
2. Verificar a consistência entre objetivos, requisitos, conteúdo programático, arquitetura e versões.
3. Verificar se as alterações introduziram novas ambiguidades ou conflitos.
4. Confirmar o tratamento das descobertas impeditivas.
5. Registrar as questões deliberadamente adiadas.
6. Emitir parecer final sobre a prontidão do PRD para o planejamento da V1.

**Saída esperada:**

- PRD consolidado como linha de base do produto.
- Relatório de revisão concluído.
- Parecer final.
- Relação de questões a serem tratadas durante os incrementos, quando aplicável.

## 6. Diretrizes para a entrevista

A entrevista deverá priorizar decisões de produto, escopo e aprendizagem.

Para cada questão relevante, utilizar preferencialmente o seguinte formato:

### Questão XX — Título

- **Contexto:** problema ou conflito identificado.
- **Decisão anterior:** quando aplicável.
- **Alternativas:** opções razoáveis de tratamento.
- **Impacto:** consequências das alternativas.
- **Recomendação:** opção sugerida pelo agente e justificativa.
- **Pergunta:** decisão solicitada ao Product Owner.

Sempre que possível, oferecer alternativas objetivas, incluindo a possibilidade de manter a decisão anterior ou adiar a questão.

Não é necessário realizar uma entrevista com quantidade predeterminada de perguntas. A quantidade deverá ser proporcional às decisões efetivamente necessárias.

## 7. Registro da revisão complementar

Acrescentar ao `PRD-REVIEW.md` uma seção denominada:

### Revisão complementar — Avaliação independente

Registrar:

- Descobertas avaliadas.
- Parecer do Codex sobre cada descoberta.
- Decisões do Product Owner.
- Alterações realizadas.
- Questões rejeitadas ou adiadas.
- Decisões anteriores eventualmente substituídas.
- Parecer conclusivo.

Não apagar nem reescrever o histórico da revisão anterior para fazê-lo parecer consistente com decisões posteriores.

## 8. Critérios de conclusão

- [ ] Todas as recomendações independentes foram avaliadas.
- [ ] As recomendações pertinentes foram fundamentadas.
- [ ] Os conflitos com decisões anteriores foram identificados.
- [ ] As decisões necessárias foram submetidas ao Product Owner.
- [ ] As alterações aprovadas foram aplicadas.
- [ ] As decisões anteriores substituídas foram identificadas.
- [ ] O PRD permanece consistente entre suas seções.
- [ ] Não existem problemas impeditivos para o planejamento da V1.
- [ ] As questões adiadas estão registradas.
- [ ] O parecer final está registrado.

## 9. Restrições

- Não repetir integralmente as três revisões anteriores.
- Não ampliar o escopo sem aprovação.
- Não implementar funcionalidades.
- Não antecipar o desenho detalhado da arquitetura.
- Não produzir novos artefatos de especificação sem necessidade.
- Não buscar perfeição documental como condição para iniciar o desenvolvimento.
- Não iniciar uma nova rodada abrangente de revisão, salvo se forem identificados problemas impeditivos que a justifiquem.

## 10. Instrução de execução

Executar inicialmente a tarefa T01.

Em seguida, conduzir a entrevista prevista na T02, caso existam questões que necessitem de decisão.

Após concluir a entrevista, executar a T03 e apresentar a proposta consolidada de alterações.

Aguardar aprovação explícita do Product Owner antes de executar as tarefas T04 e T05.

O objetivo final é encerrar a revisão do PRD e estabelecer uma linha de base adequada ao desenvolvimento iterativo do Poker101.