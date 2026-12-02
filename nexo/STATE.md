# Estado NEXO-S — Poker101

- **Método:** NEXO-S 0.2 experimental.
- **Pacote de skills:** 0.2.0-exp.1; alvo Codex. Fonte interna indicada pelo manifesto: NEXO 0.2 (`core/v0.2/`).
- **Data de adoção:** 2026-12-01.
- **Classificação:** projeto com documentação de produto e núcleo de aplicação implementado.
- **Autonomia:** default.
- **Iteração ativa:** nenhuma.
- **Tickets:** T-001 concluído na I-01; T-002 concluído na I-02; T-003 concluído na I-03; T-004 concluído na I-04 (CA1–CA7 validados independentemente); T-005 concluído na I-05 (CA1–CA6 validados independentemente); T-006 concluído na I-06 (CA1–CA7 validados independentemente); T-007 concluído na I-07 (CA1–CA3 validados independentemente); T-008 concluído na I-08 (CA1–CA6 validados independentemente); T-009–T-012 concluídos em I-09 e validados independentemente; T-013–T-016 concluídos em I-10; T-017 concluído em I-11 com CA1–CA7 validados independentemente; T-018–T-025 priorizados para V2.
- **DoD:** aprovado pelo Product Owner; critérios registrados em `nexo/REQUIREMENTS.md`.
- **Etapa atual:** I-11 encerrada; implementação e validação de T-017 concluídas.
- **Checkpoint:** em 2026-12-01, o Product Owner aprovou a sequência T-017–T-025, a especificação complexa de T-017 e a execução autônoma até fechamento. I-11 incluiu somente T-017.
- **Próximo passo:** planejar I-12 a partir da prioridade V2 aprovada; próximo ticket aberto é T-018.
- **Decisões registradas:** ordem de prioridade T-001–T-008 e ordem T-009–T-012 para I-09 definidas pelo Product Owner em 2026-12-01; especificação de T-001 aprovada pelo Product Owner em 2026-12-01; M00 antes de M01 em páginas distintas; cobertura de categorias de treino mais equilibrada; identificação separada de build da aplicação e versão do material.
- **Bloqueios:** nenhum. O campo de prioridade antigo de T-004 foi reconciliado com a decisão já registrada de seguir a sequência T-001, T-002, ... T-008; as dependências T-001 e T-003 estão concluídas.

## Mapa de registros do projeto

- `docs/PRD.md` — fonte normativa dos requisitos e versões V1–V3.
- `docs/PRD-REVIEW.md` — decisões de produto e histórico das revisões; a decisão complementar sobre No-Limit na V2 substitui a decisão anterior sobre regras modificadas.
- `nexo/REQUIREMENTS.md` — requisitos mapeados do PRD e proposta de DoD.
- `nexo/BACKLOG.md` — backlog e ordens de prioridade aprovadas pelo Product Owner; associação de versão permanece explícita por ticket/requisito.
- `nexo/ITERATIONS.md` — histórico de iterações e resultados de fechamento.
- `nexo/ROADMAP.md` — marcos V1–V3 e evoluções posteriores, derivados do PRD aprovado.
- `nexo/INBOX.md` — ideias e perguntas ainda não triadas.
- `nexo/tickets/` — tickets NEXO-S iniciais.
- `nexo/NEXO-S-MANIFEST.md` — manifesto local com identidade e hashes do pacote.
