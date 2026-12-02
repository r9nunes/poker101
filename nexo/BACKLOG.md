# Backlog — Poker101

Os tickets abaixo derivam de requisitos registrados em `nexo/REQUIREMENTS.md`. Em 2026-12-01, o Product Owner definiu a prioridade sequencial T-001, T-002, ... T-008; os tickets iniciais foram concluídos nas I-01–I-08.

## Prioridade aprovada

| Prioridade | Ticket | Resumo | Situação | Dependências |
|---:|---|---|---|---|
| 4 | [T-004](tickets/T-004.md) | Correção objetiva e feedback explicativo | Concluído I-04 | T-001, T-003 |
| 5 | [T-005](tickets/T-005.md) | Configuração de sessões de treino | Concluído I-05 | T-003 |
| 6 | [T-006](tickets/T-006.md) | Progresso local por assunto | Concluído I-06 | T-004, T-005 |
| 7 | [T-007](tickets/T-007.md) | Percurso recomendado com início livre | Concluído I-07 | T-002 |
| 8 | [T-008](tickets/T-008.md) | Execução local offline e interface responsiva | Concluído I-08 | — |

## Prioridade aprovada para I-09

O Product Owner definiu que todos os quatro tickets derivados do feedback entram em I-09; a sequência abaixo foi organizada por defeito confirmado, clareza didática e melhorias de interface, sem dependências técnicas entre eles.

| Prioridade | Ticket | Resumo | Situação | Dependências |
|---|---|---|---|---|
| 9 | [T-009](tickets/T-009.md) | Exibir cartas no exercício “Comparar mãos” | Concluído I-09 | — |
| 10 | [T-010](tickets/T-010.md) | Completar explicações e exemplos didáticos V1 | Concluído I-09 | — |
| 11 | [T-011](tickets/T-011.md) | Melhorar navegação, conferência e acesso à prática | Concluído I-09 | — |
| 12 | [T-012](tickets/T-012.md) | Simplificar ordenação e reduzir rolagem no treino | Concluído I-09 | — |

## Histórico de prioridade aprovada para I-10 (encerrada)

Em 2026-12-01, o Product Owner aprovou a ordem T-013, T-014, T-015 e T-016, seguida do planejamento da V2. Os quatro tickets compõem I-10 nessa sequência. Isso define a ordem de trabalho, sem criar atribuição de marco para T-016.

| Prioridade | Ticket | Resumo | Situação | Dependências |
|---|---|---|---|---|
| 13 | [T-013](tickets/T-013.md) | Corrigir links internos de conteúdo que retornam 404 | Concluído I-10 | — |
| 14 | [T-014](tickets/T-014.md) | Criar M00 introdutório em página própria antes do M01 | Concluído I-10 | — |
| 15 | [T-015](tickets/T-015.md) | Equilibrar cobertura de categorias nas sessões de treino | Concluído I-10 | — |
| 16 | [T-016](tickets/T-016.md) | Exibir build da aplicação e edição do material | Concluído I-10 | — |

## Nota de priorização

A ordem sequencial inicial foi definida pelo Product Owner. As iterações I-01 a I-08 incluíram somente o ticket de prioridade correspondente e foram encerradas. Para I-09, o Product Owner autorizou os quatro tickets novos e a sequência 9–12. Para I-10, autorizou T-013–T-016 na sequência 13–16; todos foram concluídos. Os requisitos V2 foram decompostos em T-017–T-025; prioridade e seleção para iteração ficam pendentes.

## Prioridade aprovada para V2

Em 2026-12-01, o Product Owner aprovou a sequência T-017–T-025 e autorizou iniciar por T-017. A ordem considera dependências de entrega. I-11 concluiu apenas T-017, por ser complexo e exigir aprovação de especificação antes da implementação.

| Prioridade | Ticket | Resumo | Situação | Dependências |
|---|---|---|---|---|
| 17 | [T-017](tickets/T-017.md) | Motor de regras e estado de No-Limit para situações suportadas | Concluído I-11 | — |
| 18 | [T-018](tickets/T-018.md) | Conteúdo e consulta rápida de ações, rodadas, posições e apostas | A priorizar | — |
| 19 | [T-019](tickets/T-019.md) | Simulação guiada de uma mão válida de No-Limit | A priorizar | T-017, T-018 |
| 20 | [T-020](tickets/T-020.md) | Cálculos de probabilidades de poker com premissas explícitas | A priorizar | T-001 concluído |
| 21 | [T-021](tickets/T-021.md) | Conteúdo e exercícios de probabilidades M10 | A priorizar | T-020 |
| 22 | [T-022](tickets/T-022.md) | Conteúdo e exercícios de estratégia básica M11 | A priorizar | T-017, T-018 |
| 23 | [T-023](tickets/T-023.md) | Sessões V2 e histórico de desempenho | A priorizar | T-019, T-021, T-022 |
| 24 | [T-024](tickets/T-024.md) | Exportar progresso local | A priorizar | — |
| 25 | [T-025](tickets/T-025.md) | Importar backup de progresso com validação | A priorizar | T-024 |

**Pontos a resolver nas especificações:** T-020 registra se equity começa com mão conhecida ou inclui ranges. T-025 registra como combinar/restaurar arquivo importado quando já existe progresso local. Nenhuma dessas decisões foi presumida.
