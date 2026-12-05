# Requisitos — Poker101

Fonte: [`docs/PRD.md`](../docs/PRD.md), revisado após a revisão complementar registrada em [`docs/PRD-REVIEW.md`](../docs/PRD-REVIEW.md).

## Requisitos da V1

- **R-01 — Conteúdo introdutório:** conteúdo em português sobre objetivo do jogo, cartas próprias e comunitárias, fluxo geral de uma mão e formas de vencer, integrado aos módulos existentes; incluir glossário com termos usuais em inglês e equivalentes em português. Ensinar a reconhecer nomes e símbolos de cartas e naipes, esclarecer o uso alto/baixo do ás, explicar os nomes e a ordem geral das etapas comunitárias, definir termos necessários como *showdown* e explicar em nível qualitativo que a hierarquia das mãos acompanha sua frequência relativa. Identificar Broadway e wheel quando forem apresentados. Introduzir termos em inglês no glossário e, no texto, junto ao equivalente em português na primeira ocorrência relevante; depois preferir o português quando isso não prejudicar a compreensão. Incluir referências complementares somente quando enriquecerem o assunto, com relevância e acessibilidade do link verificadas.
- **R-02 — Cartas e avaliação de mãos:** representar baralho e cartas; classificar mãos de cinco cartas; comparar mãos, aplicar desempates e determinar as cinco melhores cartas entre cinco e sete disponíveis, reconhecendo empates e respostas equivalentes. Exemplos de empate e melhor mão devem explicar quais cartas determinam o resultado, inclusive quando cartas privadas não alteram uma mão completa formada pelas comunitárias.
- **R-03 — Exercícios objetivos:** gerar exercícios válidos orientados ao assunto/habilidade escolhido; registrar os dados concretos de cada ocorrência para reprodução. Exercícios de comparação devem exibir explicitamente as cartas comunitárias e as cartas privadas de cada pessoa.
- **R-04 — Correção e feedback:** corrigir exercícios objetivos, aceitar respostas equivalentes válidas e explicar resultado e critérios.
- **R-05 — Sessões de treino:** selecionar assuntos, quantidade e dificuldade; permitir sessão contínua ou com quantidade definida.
- **R-06 — Progresso local:** registrar exercícios, acertos e erros por assunto entre sessões; permitir consultar e reiniciar o progresso; preservar dados em atualizações enquanto permanecerem disponíveis no mesmo navegador/contexto de armazenamento.
- **R-07 — Execução e interface:** aplicação client-side, estática e sem dependências externas para suas funções principais; uso offline na execução por servidor local simples; compatibilidade com navegadores modernos e responsividade desde a V1, com computadores priorizados. Ao navegar entre módulos, levar a área de leitura ao início do novo conteúdo. Oferecer interação direta para ordenar categorias, ocultar respostas dos blocos de conferência até solicitação, permitir acesso direto à prática de cada módulo e reduzir rolagem desnecessária em exercícios sem comprometer legibilidade ou acessibilidade.
- **R-08 — Percurso de aprendizagem:** sugerir uma sequência de assuntos, permitindo que a pessoa comece por outro assunto disponível.
- **R-09 — Módulo introdutório M00 (V1):** apresentar “Primeiros passos no Texas Hold’em” em uma página própria, antes do M01. O M01 permanece em página distinta; o M00 não substitui nem incorpora o conteúdo de cartas do M01.
- **R-10 — Cobertura de categorias no treino (V1):** sessões de treino devem oferecer cobertura mais equilibrada das categorias selecionadas, reduzindo a impressão de foco excessivo em pares. A política exata de distribuição e repetição será definida na especificação do ticket.
- **R-11 — Identificação de versão na interface:** informar separadamente a versão/build da aplicação e a edição do material didático, em local visível e com identificadores mantidos de forma consistente. O formato e o escopo de atualização serão definidos na especificação do ticket.

## Requisitos de versões posteriores

- **R-12 — Regras e estado de No-Limit (V2):** aplicar regras reais de No-Limit Texas Hold’em às situações suportadas, incluindo ações, posições, rodadas, stacks, apostas, potes, all-in, showdown e empates. A geração limita-se a situações válidas sem potes secundários; as regras não são simplificadas para acomodar a implementação. Ver M06–M09, RF09.
- **R-13 — Conteúdo de regras e consulta rápida (V2):** ensinar ações, rodadas, posições e apostas segundo No-Limit Texas Hold’em e disponibilizar consulta rápida correspondente. Ver M06–M09, RF01, RF10.
- **R-14 — Probabilidades e exercícios (V2):** ensinar e praticar outs, odds, pot odds e equity com premissas explícitas e distribuição natural pertinente. Ver M10, RF02–RF04.
- **R-15 — Estratégia básica e exercícios (V2):** ensinar avaliação de mãos iniciais, posições e decisões básicas em situações válidas de No-Limit; explicar premissas e distinguir ações inválidas, possíveis e recomendadas. Ver M11, RF01–RF04.
- **R-16 — Simulação guiada (V2):** apresentar progressivamente cartas, jogadores, posições, apostas, ações e consequências numa mão válida de No-Limit, incluindo empate/divisão de pote e sem situações que exijam pote secundário. Ao final da mão, identificar a categoria da melhor combinação do usuário e do oponente. Ver M12, RF09.
- **R-17 — Sessões e histórico V2:** permitir treinar regras, probabilidades e simulação e consultar histórico de sessões e evolução do desempenho. Ver RF05, RF07.
- **R-18 — Exportação do progresso (V2):** permitir exportar manualmente o progresso local para backup ou transferência, sem serviço remoto. Ver RF11.
- **R-19 — Importação do progresso (V2):** permitir importar manualmente um backup validado para restaurar ou transferir o progresso, sem serviço remoto e sem descartar dados existentes silenciosamente. A política para conflitos entre dados será definida na especificação. Ver RF11.
- **R-20 — Tema da interface:** permitir escolher tema claro, escuro ou seguir a preferência do sistema operacional, com a escolha aplicada à interface e preservada entre visitas no mesmo navegador.
- **R-21 — Identificação consistente dos módulos:** a numeração exibida na navegação lateral deve corresponder ao identificador de cada módulo apresentado no título do conteúdo, incluindo o M00 introdutório.

- **V2:** simulação guiada com regras reais de No-Limit Texas Hold’em para um conjunto restrito de situações válidas; exercícios de probabilidades e estratégia com premissas explícitas; exportação e importação do progresso. Os requisitos R-12–R-19 mapeiam esse escopo.
- **V3:** revisão adaptativa e ampliação da cobertura de No-Limit, incluindo situações com potes secundários; suporte offline opcional na versão hospedada.
- **Após V3:** partidas completas contra jogadores simulados, análise de decisões, outros formatos de poker, CLI e internacionalização, conforme prioridade futura.

## Definition of Done (DoD) — aprovado

1. Todos os critérios de aceitação do ticket têm evidência registrada ou uma dispensa explícita do Product Owner.
2. Verificações/testes relevantes definidos para o ticket foram executados; falhas existentes ou não aplicáveis ficam registradas, sem ocultação.
3. Artefatos afetados e documentação pertinente foram atualizados.
4. O ticket não amplia nem altera o escopo aprovado sem decisão do Product Owner.
5. O estado e as evidências do ticket/backlog refletem o resultado entregue.

Aprovado pelo Product Owner em 2026-12-01.
