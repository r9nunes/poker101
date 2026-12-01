# Revisão do PRD — Poker101

## Decisões complementares do Product Owner — 2026-12-01

- Criar M00 “Primeiros passos no Texas Hold’em” em página distinta e antes do M01. M01 continua sendo uma página própria. Esta decisão substitui a formulação anterior da V1 que proibia módulo adicional e agregava a introdução ao M01.
- Melhorar a cobertura das categorias selecionadas nas sessões de treino para evitar concentração percebida em pares; regra de equilíbrio fica para especificação do ticket.
- Exibir separadamente na interface o build da aplicação e a versão do material didático. O exemplo aprovado como direção é `Aplicação · build <id> · Material V1`; o identificador definitivo e sua manutenção ficam para especificação.

## Identificação do PRD avaliado

- **Arquivo avaliado:** `docs/PRD.md`.
- **Versão:** documento sem número de versão ou data de revisão declarados.
- **Integridade da entrada:** o documento foi avaliado quando estava em `spec/PRD.md`; por decisão do Product Owner, foi movido para `docs/PRD.md`. O conteúdo avaliado permanece o mesmo.
- **Etapas executadas:** T01–T08. A linha de base foi avaliada antes da revisão; a versão final foi atualizada após as decisões do Product Owner.
- **Data da revisão:** 2026-12-01.

## Resumo executivo

O PRD apresenta uma proposta coerente de ferramenta didática para iniciantes, com modalidade delimitada a Texas Hold'em, prática com feedback, evolução incremental e uma arquitetura compatível com hospedagem estática. A classificação e comparação de mãos, a escolha das cinco melhores cartas entre até sete, e o treino repetido formam uma base adequada para um MVP de fundamentos.

A entrevista resolveu as decisões centrais de escopo, regras, execução local, empates, idioma, arquitetura, progresso e navegação. O PRD foi atualizado para separar os requisitos em V1 (fundamentos e progresso básico), V2 (simulação restrita a situações válidas de no-limit, probabilidades, estratégia básica e exportação/importação) e V3 (revisão adaptativa e evolução para no-limit).

**Parecer final:** o PRD revisado está coerente com as decisões registradas e pronto para orientar o planejamento da V1. Não há evidência de erro factual de poker no documento avaliado. Detalhes das situações válidas de no-limit e critérios pedagógicos mais específicos ficam para os incrementos; o PRD não fixa metas numéricas de aprendizagem, conforme decisão do Product Owner.

## Referências consultadas

- [World Poker Federation — Como jogar Texas Hold’em](https://worldpokerfederation.org/poker/how-to-play-poker/variants-and-rules/how-to-play-texas-holdem/): regras introdutórias e uso das cartas próprias e comunitárias.
- [PokerStars Learn — Regras de Texas Hold’em](https://www.pokerstars.com/poker/learn/lesson/texas-holdem-rules/): rodadas, ações e regras para iniciantes.
- [PokerStars — Hierarquia das mãos](https://www.pokerstars.com/poker/games/rules/hand-rankings/): ranking padrão de mãos.
- Agarwal, Nunes & Blunt (2021), [revisão sistemática sobre prática de recuperação em escolas e salas de aula](https://doi.org/10.1007/s10648-021-09595-9): evidência aplicada sobre prática de recuperação e condições de feedback.
- Yang et al. (2021), [meta-análise sobre quizzes e aprendizagem em sala de aula](https://pubmed.ncbi.nlm.nih.gov/33683913/): resultados agregados e moderadores, incluindo repetição e feedback corretivo.

As referências de poker servem como validação geral de regras introdutórias; não substituem a escolha explícita de uma estrutura de jogo (por exemplo, no-limit) nem um regulamento completo para casos de apostas.

## Domain & Learning Review

### DOM-001 — Estrutura de apostas e regras ensinadas não estão delimitadas

- **Severidade:** Alta.
- **Tipo:** Ambiguidade.
- **Referência:** PRD, seções 4, 7 (M06–M09), RF03, RF09 e incremento 3.
- **Problema:** o produto se limita a Texas Hold’em, mas não declara a estrutura de apostas (no-limit, pot-limit ou fixed-limit), nem uma convenção simplificada própria. O PRD inclui ações permitidas, raises, all-in, potes e situações simuladas. A validade e as consequências de ações variam conforme a estrutura e o estado das apostas.
- **Impacto:** conteúdo e exercícios podem dar respostas divergentes sobre ações legais; a simulação pode ensinar regras incompatíveis com a experiência pretendida.
- **Recomendação:** decidir e nomear a estrutura para o MVP, ou declarar explicitamente um modelo didático simplificado. Descrever apenas as regras que afetam os exercícios e a simulação.
- **Evidência:** guias introdutórios de Texas Hold’em distinguem rodadas e ações; a estrutura de apostas determina como essas ações se aplicam ([WPF](https://worldpokerfederation.org/poker/how-to-play-poker/variants-and-rules/how-to-play-texas-holdem/), [PokerStars Learn](https://www.pokerstars.com/poker/learn/lesson/texas-holdem-rules/)).
- **Decisão:** Aceita — MVP com regras didáticas simplificadas; engine preparada para evolução a Texas Hold’em no-limit. O usuário poderá escolher por onde começar.
- **Estado:** Resolvido.

### DOM-002 — “Probabilidades básicas” agrega conceitos de escopo e dificuldade diferentes

- **Severidade:** Média.
- **Tipo:** Ambiguidade.
- **Referência:** PRD, M10, RF03 e seção 12.
- **Problema:** M10 agrupa outs, odds, pot odds e equity sob “probabilidades”, mas o requisito de exercícios diz “probabilidades básicas” sem indicar quais conceitos e em que incremento. Pot odds e equity dependem de contexto e premissas; não são apenas cálculo de combinações.
- **Impacto:** risco de antecipar conteúdo estratégico ao MVP de regras e mãos e de produzir feedback sem explicitar premissas (cartas conhecidas, cartas possíveis, número de oponentes e momento da mão).
- **Recomendação:** separar cálculo combinatório introdutório de conceitos de decisão; marcar pot odds/equity como evolução ou especificar quais entram no MVP e as premissas apresentadas ao aluno.
- **Evidência:** inferência baseada na distinção entre os conceitos enumerados no próprio PRD e seu escopo de regras/simulação; as referências introdutórias consultadas tratam ranking e sequência de jogo como fundamentos separados de estratégia.
- **Decisão:** Aceita — probabilidades e decisões estratégicas ficam para a segunda versão.
- **Estado:** Resolvido.

### DOM-003 — Empate e divisão de pote não aparecem como resultados da simulação

- **Severidade:** Média.
- **Tipo:** Omissão.
- **Referência:** PRD, RF03, RF09, incremento 3 e critérios de sucesso.
- **Problema:** RF03 inclui identificar empates, mas a simulação integrada não diz como representar empate, divisão do pote ou eventual pote secundário. Para uma simulação completa, comparar apenas uma mão vencedora não cobre todos os desfechos possíveis.
- **Impacto:** resultados incorretos ou incompletos em situações de empate e all-in; explicações didáticas podem entrar em conflito com o avaliador.
- **Recomendação:** explicitar empate e divisão do pote como resultados cobertos pelo MVP de simulação, e decidir se potes secundários entram no escopo ou ficam fora com uma restrição clara às situações geradas.
- **Evidência:** o ranking padrão admite mãos empatadas e divisão do pote; a consulta de regras da PokerStars descreve divisão do pote quando jogadores empatam ([regras de poker](https://www.pokerstars.com/poker/games/rules/?siteId=ae4af851-27e4-4a7b-b240-fd7eed084f55)).
- **Decisão:** Aceita — ensinar empates e divisão do pote; excluir situações que exijam potes secundários no MVP.
- **Estado:** Resolvido.

### DOM-004 — Progressão proposta é plausível, mas objetivos observáveis e pré-requisitos não estão definidos

- **Severidade:** Baixa.
- **Tipo:** Oportunidade de melhoria.
- **Referência:** PRD, seções 6, 7, 11 e 14.
- **Problema:** a sequência geral vai de cartas e mãos para apostas e simulação, mas M10 (probabilidades) e M11 (estratégia básica) aparecem antes de M12 sem dependências explícitas; não há critério observável para “domínio” ou para avançar de dificuldade.
- **Impacto:** pode resultar em progressão inconsistente e em estimativas de domínio difíceis de interpretar, mas não impede o primeiro incremento, que é focado em mãos.
- **Recomendação:** para os incrementos que incluam progressão, definir resultados de aprendizagem observáveis e critérios simples de domínio. Isso pode ficar na especificação dos conteúdos e exercícios, sem detalhar algoritmo no PRD.
- **Evidência:** a literatura consultada sustenta prática de recuperação como abordagem promissora, mas não valida automaticamente qualquer sequência ou algoritmo específico; a revisão sistemática registra variação de efeitos conforme condições e formatos ([Agarwal et al., 2021](https://doi.org/10.1007/s10648-021-09595-9)).
- **Decisão:** Parcialmente aceita — mostrar uma sequência recomendada, permitindo iniciar por outro assunto. Critérios específicos de domínio serão definidos nos conteúdos e incrementos, sem metas numéricas no PRD neste momento.
- **Estado:** Resolvido.

**Parecer de domínio e aprendizagem:** fundamentos de ranking, comparação e melhor mão entre cartas disponíveis estão bem representados. O Product Owner decidiu sequência recomendada com liberdade de escolha do ponto inicial. O MVP usará regras didáticas simplificadas, cobrirá empates e evitará potes secundários. Probabilidades e estratégia ficam para V2; a revisão adaptativa fica para V3. Não há evidência de erro factual no texto avaliado.

## Product & Requirements Review

### PRD-001 — Capacidades do produto completo e do MVP estão misturadas

- **Severidade:** Alta.
- **Tipo:** Inconsistência de escopo.
- **Referência:** PRD, seções 6.3, 7 (M10–M11), RF03–RF08, seção 11 e seção 12.
- **Problema:** revisão adaptativa, priorização por erros, nível estimado de domínio, probabilidade e decisões estratégicas aparecem como capacidades atuais nos modos e requisitos. Porém, repetição espaçada e treinamento adaptativo estão em evoluções futuras; probabilidades e estratégia não constam nos três incrementos do MVP.
- **Impacto:** dificulta estimar o MVP e pode levar a implementar capacidades que o próprio plano adia, ou a considerar incompleto um produto que cumpre os incrementos descritos.
- **Recomendação:** classificar cada RF como MVP, evolução ou requisito transversal. Se RF08 permanecer no MVP, definir uma versão mínima coerente com o histórico registrado em RF07; caso contrário, mover sua formulação normativa para evoluções futuras. Aplicar a mesma distinção a tipos de exercício estratégicos e probabilidades.
- **Evidência:** comparação direta entre seções 6–8, 11 e 12 do PRD.
- **Decisão:** Aceita — alocar revisão adaptativa à V3, probabilidades e decisões estratégicas à V2; preparar dados/arquitetura para revisão adaptativa futura. A pessoa pode escolher o ponto de início na sequência recomendada.
- **Estado:** Resolvido.

### PRD-002 — Critérios de sucesso não estão mensuráveis

- **Severidade:** Média.
- **Tipo:** Verificabilidade.
- **Referência:** PRD, seções 3, 7, RF06–RF08 e 14.
- **Problema:** o sucesso é descrito por capacidades do usuário e “evolução do aprendizado”, sem indicar como será observado ou qual evidência mínima demonstrará que o iniciante aprendeu. “Nível estimado de domínio” também não tem definição operacional.
- **Impacto:** será difícil avaliar se o produto atingiu seus objetivos e se recomendações ou estimativas de domínio são confiáveis.
- **Recomendação:** adotar indicadores simples e observáveis para avaliação (por exemplo, desempenho em exercícios de retenção por assunto, comparando tentativas ao longo do tempo), deixando metas numéricas para quando houver uma linha de base. Evitar prometer que taxa de acerto sozinha mede aprendizagem.
- **Evidência:** meta-análises sobre quizzes encontram benefício médio, mas também variação por formato, repetição e feedback; desempenho imediato não constitui por si só medida suficiente de transferência ou retenção ([Yang et al., 2021](https://pubmed.ncbi.nlm.nih.gov/33683913/)).
- **Decisão:** Aceita — acompanhar acertos e erros por assunto entre sessões, sem meta numérica inicial.
- **Estado:** Resolvido.

### PRD-003 — Público-alvo e idiomas da experiência não estão totalmente alinhados

- **Severidade:** Baixa.
- **Tipo:** Ambiguidade.
- **Referência:** PRD, seções 4, 7 e 15.
- **Problema:** o público é definido como iniciante em português, mas os módulos usam muitos termos em inglês e a proposta de valor está em inglês. O glossário é citado, sem declarar idioma principal ou política de apresentação dos termos.
- **Impacto:** possível barreira para iniciantes e inconsistência entre conteúdo, interface e nomenclatura técnica.
- **Recomendação:** declarar o idioma principal do MVP e usar termos em português com os equivalentes usuais em inglês no glossário, quando isso apoiar a aprendizagem.
- **Evidência:** observação textual do PRD; é uma oportunidade de clareza editorial, não uma falha de regra.
- **Decisão:** Aceita — interface e conteúdo em português, com termos comuns em inglês apresentados junto aos equivalentes e glossário.
- **Estado:** Resolvido.

### PRD-004 — Nível e volume dos requisitos podem ser organizados em incrementos sem mais detalhamento

- **Severidade:** Baixa.
- **Tipo:** Oportunidade de melhoria.
- **Referência:** PRD, RF01–RF11 e seção 11.
- **Problema:** os requisitos são úteis como visão de produto, mas não indicam claramente sua prioridade por incremento. Por exemplo, exportar/importar/reiniciar progresso está em RF11, sem posição no plano de incrementos.
- **Impacto:** estimativas e aceite podem variar entre implementadores, embora o detalhe possa ser resolvido no planejamento de cada incremento.
- **Recomendação:** acrescentar marcação leve de prioridade/MVP aos requisitos ou uma matriz curta RF × incremento; não detalhar interfaces ou algoritmos no PRD.
- **Evidência:** comparação direta entre seção 8 e plano da seção 11.
- **Decisão:** Aceita — identificar cada requisito com a versão inicial de entrega e registrar capacidades que evoluem em versões seguintes.
- **Estado:** Resolvido.

**Parecer de produto e requisitos:** visão, público e proposta de valor estão alinhados. A divisão V1–V3 resolve a ambiguidade entre capacidades do produto e escopo de entrega; é preciso aplicar os rótulos aos RF e ajustar requisitos compostos (como RF05 e RF08) para indicar suas etapas. O sucesso do V1 será acompanhado por acertos e erros por assunto entre sessões, sem uma meta numérica inicial.

## Architecture Review

### ARC-001 — “Execução local/offline” mistura acesso por arquivo e servidor local

- **Severidade:** Alta.
- **Tipo:** Ambiguidade / viabilidade.
- **Referência:** PRD, seções 3, RNF02–RNF03, seção 10 e seção 16.1–16.3.
- **Problema:** o PRD promete execução local, funcionamento offline e persistência no navegador, mas não distingue abrir arquivos diretamente (`file://`) de servir a aplicação por um servidor local. Navegadores podem tratar armazenamento e recursos de origem `file://` de forma diferente; no site hospedado, armazenamento local também é separado por origem/navegador.
- **Impacto:** o produto pode funcionar em um modo local e falhar em outro quanto à persistência, carregamento de conteúdo ou importação/exportação, contrariando expectativa de “funcionar localmente”.
- **Recomendação:** escolher o significado de execução local do MVP (arquivo aberto ou servidor local) e declarar o comportamento de persistência esperado. Manter exportação/importação como meio explícito de transferência entre ambientes, como o próprio PRD já propõe.
- **Evidência:** inferência de plataforma: navegadores associam armazenamento ao contexto/origem e não oferecem promessa portátil para caminhos `file://`; o PRD requer simultaneamente armazenamento local e execução local.
- **Decisão:** Aceita — execução local por servidor local simples, sem necessidade de conexão com a internet; consolidar essa regra em uma seção normativa.
- **Estado:** Resolvido.

### ARC-002 — Reprodutibilidade dos exercícios não define como reconstruir uma ocorrência

- **Severidade:** Média.
- **Tipo:** Incompletude.
- **Referência:** PRD, RF02, RF05, RNF08 e seção 10.
- **Problema:** RNF08 pede reprodução de exercícios, mas o PRD não exige identificar uma instância gerada nem registrar seus parâmetros. Reproduzir usando apenas o mesmo assunto ou nível não garante as mesmas cartas e situação.
- **Impacto:** relatos de erro podem não ser reproduzíveis; depuração e verificação de conteúdo ficam mais difíceis.
- **Recomendação:** exigir que o exercício registrado possa ser reproduzido, seja salvando a instância completa ou um identificador/seed com os parâmetros necessários. A escolha técnica pode ficar para o incremento.
- **Evidência:** consequência lógica do requisito RNF08 em combinação com geração dinâmica em RF02.
- **Decisão:** Aceita — guardar dados suficientes para recriar a ocorrência exata do exercício, sem necessidade de expor uma ferramenta de depuração ao usuário.
- **Estado:** Resolvido.

### ARC-003 — Componentes propostos podem ser responsabilidades conceituais, não serviços separados

- **Severidade:** Baixa.
- **Tipo:** Oportunidade de melhoria.
- **Referência:** PRD, seção 10.
- **Problema:** a tabela nomeia seis componentes, incluindo três “engines”, mas não indica se são módulos lógicos ou processos/serviços independentes. Em uma aplicação estática client-side, uma leitura como serviços separados adicionaria complexidade sem benefício definido.
- **Impacto:** risco limitado de sobreengenharia ou desacordo sobre arquitetura inicial.
- **Recomendação:** interpretar e, se necessário, dizer que são separações lógicas de responsabilidade; deixar organização de módulos e fronteiras para o desenho do incremento. A independência do núcleo da interface já é uma diretriz suficiente para orientar a evolução inicial.
- **Evidência:** aplicação integralmente client-side e sem backend, conforme seções 9 e 10 do PRD.
- **Decisão:** Aceita — manter esses componentes como módulos lógicos no V1; serviços separados são uma possibilidade futura, sem exigência atual.
- **Estado:** Resolvido.

### ARC-004 — Diretrizes de distribuição e responsividade repetem requisitos já declarados

- **Severidade:** Baixa.
- **Tipo:** Redundância.
- **Referência:** PRD, RNF02–RNF03, RNF10, seção 10 e seção 16.
- **Problema:** execução estática, hospedagem, offline, responsividade e suporte futuro a dispositivos móveis são repetidos em requisitos não funcionais, diretrizes técnicas e seção 16. Em pontos próximos, o offline local e a experiência móvel são formulados com níveis de compromisso diferentes.
- **Impacto:** mudanças futuras podem atualizar uma seção e deixar outra contraditória; a redundância não inviabiliza o desenvolvimento atual.
- **Recomendação:** consolidar a declaração normativa em uma seção e deixar as demais com referência curta, preservando as distinções entre requisito do MVP e evolução futura.
- **Evidência:** comparação textual entre seções 9, 10 e 16.
- **Decisão:** Aceita — consolidar hospedagem, offline e responsividade sem duplicar os requisitos no PRD.
- **Estado:** Resolvido.

**Parecer de arquitetura:** aplicação estática client-side, servidor local para execução offline, separação lógica de módulos e evolução da engine para no-limit são coerentes. A V1 deverá registrar o suficiente para reproduzir exercícios gerados; não há decisão de separar serviços agora. O funcionamento em dispositivos móveis pode evoluir sem duplicar as mesmas diretrizes no PRD.

## Consolidação e priorização

| ID | Severidade | Tema | Estado após revisão |
|---|---|---|---|
| DOM-001 | Alta | Regras simplificadas e evolução para no-limit | Resolvida em docs/PRD.md |
| PRD-001 | Alta | Fronteira e progressão V1–V3 | Resolvida em docs/PRD.md |
| ARC-001 | Alta | Execução local/offline | Resolvida em docs/PRD.md |
| DOM-002 | Média | Probabilidades e decisões estratégicas | V2, conforme docs/PRD.md |
| DOM-003 | Média | Empates e potes secundários | Resolvida em docs/PRD.md |
| PRD-002 | Média | Medida de evolução | Resolvida conforme decisão, sem meta numérica |
| ARC-002 | Média | Reproduzir exercício gerado | Resolvida para V1 em docs/PRD.md |
| DOM-004 | Baixa | Progressão de aprendizagem | Sequência sugerida com liberdade de escolha; critérios detalhados nos incrementos |
| PRD-003 | Baixa | Idioma e glossário | Resolvida em docs/PRD.md |
| PRD-004 | Baixa | Prioridade de RF por versão | Resolvida com classificação dos requisitos em docs/PRD.md |
| ARC-003 | Baixa | Componentes lógicos ou serviços | Resolvida: módulos lógicos no V1 |
| ARC-004 | Baixa | Repetição de diretrizes | Resolvida; diretrizes consolidadas em docs/PRD.md |

### Matriz de versões proposta

Esta alocação mantém todos os requisitos do produto e indica quando cada capacidade começa. Requisitos que abrangem mais de uma versão são divididos em entrega inicial e evolução.

| Requisito | V1 — Fundamentos | V2 — Jogo simplificado | V3 — Evolução |
|---|---|---|---|
| RF01 Conteúdo didático | Cartas, mãos, ranking e desempates | Regras, ações, posições, apostas, probabilidades e decisões | Revisão adaptativa e conteúdos avançados |
| RF02 Geração de exercícios | Cartas, combinações, comparação e melhor mão de cinco entre até sete cartas | Situações de jogo, probabilidades e decisões estratégicas | Exercícios adaptativos e situações no-limit mais completas |
| RF03 Tipos de exercícios | Combinações, ranking, comparação, empates e melhor mão disponível | Ações, ordem de atuação, probabilidades e decisões simuladas | Potenciais tipos avançados conforme evolução do no-limit |
| RF04 Correção e feedback | Correção objetiva e explicações | Feedback de decisões, com premissas explícitas | Feedback adaptativo |
| RF05 Sessões de treinamento | Seleção de assunto, quantidade e dificuldade básicos | Sessões com exercícios de regras e simulação | Priorização adaptativa por dificuldades/recência |
| RF06 Progressão de dificuldade | Complexidade de mãos e desempates | Contexto de ações e simulação | Progressão adaptativa |
| RF07 Acompanhamento | Acertos e erros por assunto entre sessões | Histórico e evolução por sessões | Métricas que apoiam recomendações adaptativas |
| RF08 Revisão adaptativa | Preparar e armazenar dados necessários; sem recomendações ainda | Sem recomendações adaptativas ainda | Recomendar exercícios/conteúdo a revisar |
| RF09 Simulação guiada | Não se aplica | Texas Hold’em simplificado; inclui empates e divisão do pote, sem potes secundários | Evoluir para no-limit, incluindo casos de potes secundários |
| RF10 Consulta rápida | Ranking, glossário e conceitos de cartas/mãos | Regras, ações, rodadas e posições | Referência ampliada conforme novos recursos |
| RF11 Gerenciamento do progresso | Consultar e reiniciar progresso local | Exportar/importar para backup e transferência manual | Mantém capacidades; sem sincronização automática no escopo decidido |
| RNFs e arquitetura | Privacidade, execução offline por servidor local, hospedagem estática, responsividade e armazenamento local | Mantidos; engine e módulos evoluem para regras simplificadas | PWA opcional e evolução arquitetural, sem exigir serviços separados |

**Nota de escopo:** “preparar dados/arquitetura” para revisão adaptativa futura não significa entregar as recomendações no V1. A classificação de mãos segue Texas Hold’em; a simplificação escolhida se aplica às regras de apostas e simulação. A versão completa no-limit e potes secundários são propostas para V3, conforme a divisão aprovada em princípio.

## Decisões do Product Owner e resoluções

A entrevista foi concluída em 14 questões numeradas. As respostas foram aplicadas conforme descrito nas descobertas e na matriz de versões. O PRD foi alterado somente após a aprovação explícita do Product Owner.

- Regras didáticas simplificadas na V2; evolução para Texas Hold’em no-limit na V3.
- Probabilidades e decisões estratégicas básicas na V2; revisão adaptativa na V3, com dados e arquitetura preparados desde V1.
- Sequência de aprendizagem recomendada, permitindo escolher outro assunto para começar.
- Execução offline local via servidor local simples.
- Empates/divisão do pote na simulação da V2; situações com potes secundários apenas na V3.
- Acompanhamento de acertos/erros por assunto entre sessões, sem metas numéricas.
- Interface e conteúdo em português, com termos usuais em inglês explicados no glossário.
- Componentes como módulos lógicos no V1; sem serviços separados neste momento.
- PRD movido de `spec/PRD.md` para `docs/PRD.md`, conforme solicitado.
- Diretrizes de distribuição, offline e dispositivos consolidadas sem repetição.
- Consulta/reinício do progresso na V1; exportação/importação na V2.

## Verificação e parecer final

A revisão pós-alteração confirmou que:

- Todos os RF estão associados a V1, V2 ou V3, incluindo requisitos que começam numa versão e evoluem em outra; os RNFs transversais e suas exceções por versão também estão identificados.
- O roadmap e os RF concordam sobre o momento da simulação, probabilidades, estratégia, revisão adaptativa, no-limit, potes secundários e portabilidade do progresso.
- O PRD preserva os requisitos para versões futuras sem apresentá-los como parte da V1.
- As diretrizes de distribuição, offline e responsividade foram consolidadas em uma seção normativa; a seção de arquitetura remete a elas. A hospedagem offline está marcada como evolução opcional da V3.
- A experiência inicial é em português e oferece sequência sugerida com escolha livre do assunto inicial.
- As decisões de negócio/avaliação ficam sujeitas a teste automatizado conforme o requisito do PRD; não foram executados testes de software como parte desta revisão documental.
- O produto não exige backend, serviços separados, IA ou sincronização em nuvem para as funções principais.

**Parecer final: aprovado com ressalvas.** `docs/PRD.md` está pronto para orientar o planejamento da V1. A estrutura didática exata das apostas simplificadas, as metas ou critérios mais detalhados de domínio e a implementação interna dos módulos devem ser resolvidas nos respectivos incrementos. O PRD deliberadamente não fixa metas numéricas de aprendizagem.



## Revisão complementar — Avaliação independente

Avaliação iniciada em 2026-12-01 a partir de `docs/PRD-REVIEW-COMPLEMENTARY.md`. O PRD não foi alterado nesta etapa. Esta seção complementa o histórico anterior sem reescrevê-lo.

### IND-001 — Nome do produto

- **Procedência:** divergência textual no título e referências do PRD/revisão.
- **Severidade revisada:** Baixa.
- **Avaliação:** procedente. O PRD ainda usa “Poker Trainer”, enquanto a decisão registrada do Product Owner estabelece Poker101.
- **Conflito com decisões anteriores:** nenhum; a decisão do nome já existe.
- **Tratamento recomendado:** atualizar o nome visível no PRD para Poker101 e o título corrente do relatório. Preservar em nota histórica que a rodada anterior avaliou o documento sob o título Poker Trainer.
- **Decisão necessária:** não; aplicação da decisão já aprovada.

### IND-002 — Usar regras reais de no-limit e restringir as situações da V2

- **Procedência:** risco não resolvido pela decisão anterior de usar “regras didáticas simplificadas” na simulação da V2.
- **Severidade revisada:** Média.
- **Avaliação:** recomendação pertinente. Alterar regras reais pode ensinar conceitos que depois precisem ser desaprendidos, além de exigir mudanças no avaliador e na engine. “Simplificado” pode se referir às situações geradas, em vez de às regras aplicadas.
- **Alternativa A:** manter regras didáticas simplificadas na V2 e migrar para no-limit na V3. Menor complexidade inicial, mas risco de transferência incorreta do que foi aprendido e retrabalho na mudança de regras.
- **Alternativa B:** adotar regras de no-limit como referência desde a V2 e restringir os exercícios a situações válidas que evitem casos ainda fora do escopo, como potes secundários. A V2 implementa menos casos, mas cada caso ensinado segue as regras reais; a V3 amplia a cobertura.
- **Recomendação:** B. É possível limitar a variedade de situações sem definir uma variante de regras incorreta. A especificação dos casos válidos pode ser feita no incremento.
- **Conflito com decisões anteriores:** reconsidera DOM-001 e a divisão V1–V3 aceita pelo Product Owner; não deve ser aplicada sem nova decisão explícita.
- **Decisão necessária:** sim, escolher A ou B.

### IND-003 — Introdução ao funcionamento do poker na V1

- **Procedência:** os módulos da V1 começam por cartas e mãos, sem apresentar explicitamente o objetivo e o fluxo geral de uma mão.
- **Severidade revisada:** Média.
- **Avaliação:** procedente. Iniciantes podem aprender ranking de mãos sem entender para que usam as cartas, quando as comunitárias aparecem ou como uma mão termina.
- **Alternativas:** criar um novo módulo M00; ou acrescentar uma breve introdução teórica à sequência existente, sem abrir módulo nem construir simulação.
- **Recomendação:** incluir uma introdução curta na V1 (objetivo, cartas próprias/comunitárias, sequência geral e formas de vencer) como conteúdo de orientação ligado aos módulos existentes. Apresentar apostas e ações só em nível panorâmico, deixando regras corretas e prática de ações para V2. Isso atende à lacuna sem criar um incremento de motor ou uma estrutura curricular adicional.
- **Conflito com decisões anteriores:** nenhum substantivo; adiciona conteúdo teórico dentro da V1 já aprovada.
- **Decisão necessária:** sim, aceitar a introdução enxuta ou adiar.

### IND-004 — Distribuição pedagógica dos exercícios

- **Procedência:** a geração aleatória simples pode raramente produzir algumas categorias e não garantir cobertura do assunto que a pessoa escolheu.
- **Severidade revisada:** Média.
- **Avaliação:** procedente para exercícios de treino. O produto já permite selecionar assunto; para cumprir essa promessa, a geração precisa produzir exercícios adequados ao objetivo selecionado. Isso não deve ser confundido com ensinar a frequência natural das mãos.
- **Tratamento recomendado:** declarar que a geração de treino é orientada ao assunto/habilidade escolhidos. Nos exercícios de probabilidade, explicar as premissas e usar a distribuição natural pertinente ao problema. Não definir algoritmo, pesos ou frequência fixa no PRD.
- **Dependência:** alinhar geração por objetivo com seleção de assunto em RF05; separar de cálculo de probabilidades da V2.
- **Conflito com decisões anteriores:** nenhum.
- **Decisão necessária:** não parece necessária; decorre do treino por assunto aprovado. Registrar no PRD após aprovação geral das alterações.

### IND-005 — Aceitar respostas equivalentes

- **Procedência:** alguns exercícios podem ter mais de uma seleção concreta de cartas que produz a mesma mão válida.
- **Severidade revisada:** Média.
- **Avaliação:** procedente e relacionado à correção do produto. Um exercício não deve marcar como errada uma seleção diferente que represente uma mão de mesmo valor pelas regras aplicáveis.
- **Tratamento recomendado:** explicitar em RF04 que o avaliador aceita todas as respostas objetivamente válidas/equivalentes para a situação. O critério compara o resultado da mão, não exige uma única representação de cartas quando várias são corretas.
- **Conflito com decisões anteriores:** nenhum; concretiza correção objetiva já aprovada.
- **Decisão necessária:** não; recomendação de correção e avaliação.

### IND-006 — Preservar progresso durante atualizações

- **Procedência:** o PRD fala em persistência local e evolução dos dados, mas não explicita o que acontece ao atualizar a aplicação.
- **Severidade revisada:** Média.
- **Avaliação:** procedente, com limite importante. Em produto local, é razoável preservar os dados em atualizações feitas no mesmo navegador e contexto de armazenamento, desde que os dados não sejam apagados. Não é possível prometer preservação se a pessoa limpar o armazenamento, trocar de navegador/dispositivo ou mudar a origem; a exportação/importação prevista para V2 cobre parte da transferência manual.
- **Tratamento recomendado:** estabelecer preservação do progresso disponível em atualizações compatíveis, e compatibilidade/migração apenas quando uma mudança concreta no formato dos dados exigir. Não exigir infraestrutura genérica de migração.
- **Conflito com decisões anteriores:** nenhum, se limitada ao mesmo navegador/contexto e condicionada à persistência local; não altera a decisão de exportar/importar na V2.
- **Decisão necessária:** não, salvo se o Product Owner desejar prometer uma garantia mais ampla que o armazenamento local permite.

### IND-007 — Manter simples a reprodução de exercícios

- **Procedência:** “reproduzir exatamente” poderia ser interpretado como exigir seeds, versões de geradores ou reprodução histórica sofisticada.
- **Severidade revisada:** Baixa.
- **Avaliação:** recomendação procedente e já alinhada à decisão do Product Owner de guardar os dados concretos da ocorrência.
- **Tratamento recomendado:** nenhuma alteração substantiva necessária. Manter RNF08 e a decisão já registrada de salvar os dados suficientes do exercício; deixar formato de registro para o incremento. Não exigir seed, versionamento de geradores ou subsistema de replay.
- **Conflito com decisões anteriores:** nenhum; reforça ARC-002.
- **Decisão necessária:** não.

### IND-008 — Evitar abstrações prematuras

- **Procedência:** referências a preparação para versões futuras podem ser interpretadas como obrigação de construir agora componentes sem uso.
- **Severidade revisada:** Baixa.
- **Avaliação:** risco plausível. A decisão anterior autoriza módulos lógicos e preparação dos dados para revisão adaptativa; não autoriza implementar serviços, motor completo no-limit ou lógica adaptativa antes das versões correspondentes.
- **Tratamento recomendado:** acrescentar uma diretriz curta: preparar evolução por separação de responsabilidades, baixo acoplamento e preservação dos dados necessários; implementar apenas abstrações necessárias à versão corrente e refatorar quando a evolução concreta exigir. Não criar subsistemas genéricos antecipadamente.
- **Conflito com decisões anteriores:** nenhum; explicita o alcance da decisão ARC-003.
- **Decisão necessária:** não parece necessária, pois limita a preparação futura sem retirar a capacidade de evoluir já aprovada.

### IND-009 — Referência a serviços separados

- **Procedência:** a possibilidade de separar serviços no futuro pode soar como direção arquitetural apesar da aplicação client-side.
- **Severidade revisada:** Baixa.
- **Avaliação:** recomendação parcialmente procedente. O PRD não deve sugerir que serviços separados estejam planejados ou sejam necessários. Porém, o Product Owner já decidiu que podem ser reconsiderados no futuro; apagar essa possibilidade reverteria a decisão sem necessidade.
- **Tratamento recomendado:** manter uma referência neutra de que não há serviços separados planejados para V1–V3 e que a separação só será reconsiderada se requisitos futuros justificarem. Preservar a independência do núcleo da interface e a possibilidade futura de CLI.
- **Conflito com decisões anteriores:** a remoção total conflitaria com ARC-003; a formulação neutra preserva a decisão e reduz a impressão de compromisso.
- **Decisão necessária:** não, salvo se o Product Owner quiser substituir a decisão anterior.

### Questões para entrevista

- **Q15 (IND-002):** decidir se a V2 deve usar regras reais de no-limit com variedade de situações restrita, ou manter regras didáticas modificadas até a V3.
- **Q16 (IND-003):** decidir se a V1 deve receber uma introdução teórica enxuta sobre o funcionamento geral de uma mão.

As demais recomendações não exigem nova decisão de produto neste momento; serão incluídas na proposta de alterações para aprovação ou mantidas como decisões de implementação dos incrementos, conforme acima.


### Entrevista complementar — Decisões registradas

A entrevista adaptativa foi concluída com duas questões decisórias:

- **Q15 / IND-002 — resposta B:** reconsiderar DOM-001. A V2 deverá usar regras reais de No-Limit Texas Hold’em nos casos que apresenta, limitando a geração a situações válidas e excluindo situações que exijam potes secundários. A V3 amplia a cobertura para incluí-los. Fica substituída a decisão anterior de usar regras de apostas modificadas/simplificadas na V2; a V2 continua sendo limitada quanto à variedade de situações, não quanto à correção das regras.
- **Q16 / IND-003 — resposta A:** incluir na V1 uma introdução teórica breve sobre o objetivo do jogo, cartas próprias e comunitárias, sequência geral e formas de vencer. Inserir o conteúdo nos módulos existentes, sem criar M00, implementar simulação ou ensinar em detalhe as regras de apostas da V2.

### T03 — Proposta consolidada de alterações em `docs/PRD.md`

| Descoberta | Seção/requisito afetado | Alteração proposta | Impacto/decisão |
|---|---|---|---|
| IND-001 | Título e visão do produto; título corrente do relatório | Usar Poker101 como nome do produto. Manter nota de que a revisão anterior avaliou um documento intitulado Poker Trainer. | Já decidido anteriormente; sem nova decisão. |
| IND-002 | Seções 6, 7, RF03/RF09, seção 10 e roadmap V2/V3 | Definir No-Limit Texas Hold’em como regras de referência já na V2. Restringir a geração a situações válidas sem potes secundários; ampliar cobertura e potes secundários na V3. Não apresentar regras modificadas como poker real. | Aprovado na Q15. Substitui explicitamente a decisão anterior DOM-001 sobre regras didáticas modificadas na V2. |
| IND-003 | Conteúdo M01/início do curso, seção 11 V1 e critérios V1 | Acrescentar introdução teórica enxuta à V1 dentro do conteúdo existente; não criar M00 nem simulação. | Aprovado na Q16; baixo impacto de escopo. |
| IND-004 | RF02/RF05, V1 e exercícios de probabilidade V2 | Orientar exercícios de treino pelo assunto/habilidade selecionados. Quando o objetivo for ensinar probabilidade, apresentar e usar a distribuição natural pertinente, com premissas explícitas. Sem fixar algoritmo ou pesos. | Decorre do treino por assunto e não amplia o escopo. |
| IND-005 | RF04 e corretude | Aceitar toda resposta que resulte numa mão objetivamente válida e equivalente para a situação, mesmo que a seleção de cartas seja diferente. | Esclarecimento da correção objetiva; sem nova decisão necessária. |
| IND-006 | RNF04, RF11 e arquitetura Progress | Preservar o progresso em atualizações quando os dados permanecerem no mesmo navegador/contexto de armazenamento e não forem apagados. Fazer compatibilidade ou migração pontual quando uma evolução de formato exigir; não prometer recuperação após limpeza ou transferência de origem. Exportação/importação da V2 continua sendo o mecanismo de transferência manual. | Compatível com persistência local e decisões anteriores; sem garantia além do que o armazenamento local permite. |
| IND-007 | RNF08 e arquitetura Progress | Manter a reprodução exata guardando os dados concretos da ocorrência. Não exigir seed, histórico versionado de geradores ou subsistema genérico de replay. | Já coberto; ajuste de redação para evitar interpretação excessiva. |
| IND-008 | Diretrizes técnicas | Preparar evolução por separação de responsabilidades, baixo acoplamento e preservação dos dados necessários; implementar apenas abstrações necessárias à versão corrente e refatorar quando uma evolução concreta exigir. Não criar subsistemas genéricos antecipadamente. | Compatível com o princípio aprovado de módulos lógicos; não cria requisito funcional. |
| IND-009 | Diretrizes técnicas e evoluções posteriores | Retirar serviços separados de qualquer sugestão de roadmap V1–V3. Manter apenas que poderão ser reconsiderados após V3 se requisitos concretos justificarem; preservar independência do núcleo da interface e possibilidade de CLI. | Mantém a decisão anterior do Product Owner sem sugerir compromisso arquitetural. |

### Questões não reabertas ou adiadas

- Não foi necessário decidir formato de seed, versão de gerador ou replay; o PRD mantém armazenamento simples da situação concreta.
- Não foi necessário definir algoritmo, pesos ou distribuição de exercícios; isso pertence ao desenho do gerador no incremento, sob os princípios registrados para IND-004.
- Migrações genéricas não serão implementadas antecipadamente. A preservação é limitada ao armazenamento local que continua disponível.
- Serviços separados não fazem parte das versões atuais. A possibilidade futura fica condicionada a requisitos que a justifiquem.

### Ponto de controle T03

A proposta consolidada acima foi aprovada explicitamente pelo Product Owner antes das alterações em `docs/PRD.md`. O histórico da primeira revisão e a decisão anterior substituída foram preservados; a mudança de DOM-001 foi registrada como reconsideração aprovada, com justificativa pedagógica e de correção das regras.


### T04–T05 — Alterações aplicadas e verificação

O Product Owner aprovou explicitamente o pacote consolidado. As alterações aprovadas foram aplicadas a `docs/PRD.md`:

| IND | Resolução aplicada |
|---|---|
| IND-001 | Nome atual atualizado para Poker101. O título da revisão anterior sob “Poker Trainer” fica registrado como histórico. |
| IND-002 | A decisão anterior DOM-001 foi substituída: as situações da V2 seguem regras reais de No-Limit Texas Hold’em. A V2 limita a variedade dos cenários e exclui potes secundários; a V3 amplia a cobertura para incluí-los. A limitação é de cenários, não de regras. |
| IND-003 | Visão introdutória teórica adicionada ao conteúdo V1 dentro de M01/conteúdo inicial; sem M00 ou simulação adicional. |
| IND-004 | Geração de treino orientada ao assunto/habilidade selecionados. Exercícios de probabilidade usam a distribuição natural pertinente com premissas explícitas. Algoritmos e pesos ficam para os incrementos. |
| IND-005 | RF04 passou a exigir aceitação de respostas objetivamente válidas/equivalentes, incluindo seleções de cartas diferentes que formem mãos de força equivalente. |
| IND-006 | RNF04 prevê preservação em atualizações quando o armazenamento permanecer disponível no mesmo navegador/contexto. Compatibilidade ou migração será pontual; dados apagados ou de outra origem/dispositivo não têm garantia de recuperação. |
| IND-007 | RNF08 manteve reprodução exata mediante registro dos dados concretos do exercício; não exige seed nem histórico versionado de geradores. |
| IND-008 | Diretriz técnica limita preparação futura a separação de responsabilidades, baixo acoplamento e dados necessários; proíbe subsistemas genéricos sem uso na versão corrente. |
| IND-009 | Serviços separados não estão planejados para V1–V3; podem ser reconsiderados após V3 somente se requisitos concretos justificarem. Independência da interface e possibilidade futura de CLI foram mantidas. |

A revisão documental pós-alteração verificou que:

- As referências a regras didáticas modificadas na V2 foram removidas; a simulação V2 e os requisitos associados dizem explicitamente que as situações suportadas seguem as regras reais de no-limit.
- O escopo V3 amplia os tipos de situações e inclui potes secundários, sem sugerir que as regras de no-limit só passem a existir na V3.
- A introdução teórica V1 não exige o motor de simulação nem adiciona um módulo formal.
- Os requisitos de geração por objetivo, resposta equivalente, manutenção local de progresso e reprodução simples estão refletidos sem algoritmos ou migrações genéricas.
- O histórico da primeira revisão foi preservado. DOM-001 continua registrado com a decisão original, e esta seção documenta sua substituição após a entrevista complementar.
- As duas decisões pedidas ao Product Owner foram respondidas: Q15-B e Q16-A. As outras recomendações foram tratadas como esclarecimentos compatíveis com decisões já aprovadas ou detalhes dos incrementos.

Não foram identificados problemas impeditivos para planejar a V1. A definição dos casos válidos de no-limit da V2, incluindo quais cenários não geram potes secundários, fica para a especificação desse incremento; isso não exige especificação detalhada no PRD.

**Parecer da revisão complementar: aprovado para iniciar o planejamento da V1.** O PRD estabelece regras corretas como referência para a simulação V2, um conjunto limitado de cenários nessa versão e evolução gradual para coberturas mais amplas. O relatório mantém o parecer anterior como registro histórico e considera esta revisão complementar conclusiva.
