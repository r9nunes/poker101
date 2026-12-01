# Revisão do PRD — Poker Trainer

## Identificação do PRD avaliado

- **Arquivo avaliado:** `docs/PRD.md`.
- **Versão:** documento sem número de versão ou data de revisão declarados.
- **Integridade da entrada:** o documento foi avaliado quando estava em `spec/PRD.md`; por decisão do Product Owner, foi movido para `docs/PRD.md`. O conteúdo avaliado permanece o mesmo.
- **Etapas executadas:** T01–T08. A linha de base foi avaliada antes da revisão; a versão final foi atualizada após as decisões do Product Owner.
- **Data da revisão:** 2026-12-01.

## Resumo executivo

O PRD apresenta uma proposta coerente de ferramenta didática para iniciantes, com modalidade delimitada a Texas Hold'em, prática com feedback, evolução incremental e uma arquitetura compatível com hospedagem estática. A classificação e comparação de mãos, a escolha das cinco melhores cartas entre até sete, e o treino repetido formam uma base adequada para um MVP de fundamentos.

A entrevista resolveu as decisões centrais de escopo, regras, execução local, empates, idioma, arquitetura, progresso e navegação. O PRD foi atualizado para separar os requisitos em V1 (fundamentos e progresso básico), V2 (simulação simplificada, probabilidades, estratégia básica e exportação/importação) e V3 (revisão adaptativa e evolução para no-limit).

**Parecer final:** o PRD revisado está coerente com as decisões registradas e pronto para orientar o planejamento da V1. Não há evidência de erro factual de poker no documento avaliado. Detalhes de regras didáticas e critérios pedagógicos mais específicos ficam para os incrementos; o PRD não fixa metas numéricas de aprendizagem, conforme decisão do Product Owner.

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

