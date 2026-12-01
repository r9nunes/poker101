# Poker101 — Plano de Revisão do PRD

## 1. Objetivo

Executar uma revisão multidimensional do PRD do Poker101, identificando erros, inconsistências, lacunas, ambiguidades e riscos relevantes antes do início do desenvolvimento.

A revisão deverá ser proporcional ao porte do projeto, evitando burocracia, sobreengenharia e especificações prematuras.

## 2. Entradas e saídas

### Entrada principal

- `docs/PRD.md`: versão atual do PRD.

### Saídas esperadas

- `docs/PRD-REVIEW.md`: relatório consolidado das revisões e respectivas decisões.
- `docs/PRD.md`: versão revisada, após aprovação das alterações pelo Product Owner.

## 3. Diretrizes de execução

- Executar as tarefas na ordem estabelecida pelo plano.
- Executar as revisões de domínio, produto e arquitetura independentemente, preferencialmente em paralelo, caso o ambiente permita.
- Utilizar a mesma versão do PRD em todas as revisões.
- Não modificar o PRD durante as atividades de avaliação.
- Fundamentar as descobertas em evidências, referências ou argumentos verificáveis.
- Não inventar informações ou referências.
- Distinguir problemas concretos de oportunidades de melhoria.
- Priorizar descobertas relevantes para o produto e seu MVP.
- Não antecipar especificações detalhadas ou decisões técnicas que possam ser tomadas durante os incrementos.
- Submeter alterações de requisitos, escopo e diretrizes do produto à aprovação do Product Owner.

## 4. Plano de execução

### T01 — Preparar a revisão

**Entrada:**

- `docs/PRD.md`.

**Atividade:**

1. Ler integralmente o PRD.
2. Identificar seus objetivos, requisitos, restrições, premissas e escopo.
3. Identificar a versão do documento que será submetida à revisão.
4. Identificar referências confiáveis necessárias à validação do domínio e da abordagem pedagógica.
5. Preparar a estrutura do relatório de revisão.

**Saída esperada:**

- Estrutura inicial de `docs/PRD-REVIEW.md`.
- Identificação da versão do PRD avaliada.
- Referências iniciais para as atividades de revisão.

### T02 — Domain & Learning Review

**Entrada:**

- `docs/PRD.md`.
- Referências confiáveis sobre poker e aprendizagem.

**Atividade:**

1. Verificar a correção dos conceitos, regras e terminologias de poker.
2. Avaliar a delimitação da modalidade e das regras de jogo consideradas.
3. Identificar conceitos fundamentais ausentes ou incorretamente apresentados.
4. Avaliar a organização e a sequência dos módulos de aprendizagem.
5. Verificar a adequação dos exercícios, exemplos e simulações ao público iniciante.
6. Avaliar os mecanismos de progressão, repetição, revisão e feedback.
7. Verificar a distinção entre regras objetivas e recomendações estratégicas.
8. Identificar riscos de ensinar conceitos incorretos ou produzir avaliações inadequadas.

**Saída esperada:**

- Descobertas identificadas pelo prefixo `DOM`.
- Referências utilizadas.
- Recomendações de correção ou melhoria.
- Parecer sobre a adequação do domínio e da proposta pedagógica.

### T03 — Product & Requirements Review

**Entrada:**

- `docs/PRD.md`.

**Atividade:**

1. Avaliar o alinhamento entre problema, objetivos, público-alvo e funcionalidades.
2. Verificar a cobertura dos objetivos pelos requisitos funcionais.
3. Avaliar clareza, consistência, completude, necessidade, viabilidade e verificabilidade dos requisitos.
4. Identificar requisitos conflitantes, redundantes, ambíguos ou ausentes.
5. Avaliar a adequação do MVP e dos incrementos propostos.
6. Identificar funcionalidades desnecessárias ou prematuras.
7. Verificar se as funcionalidades propostas permitem realizar os principais cenários de aprendizagem.
8. Distinguir lacunas que precisam ser resolvidas no PRD daquelas que podem ser tratadas na especificação dos incrementos.

**Saída esperada:**

- Descobertas identificadas pelo prefixo `PRD`.
- Recomendações de correção, simplificação ou melhoria.
- Parecer sobre a adequação dos requisitos e do escopo.

### T04 — Architecture Review

**Entrada:**

- `docs/PRD.md`.

**Atividade:**

1. Avaliar a adequação das diretrizes arquiteturais aos requisitos funcionais e não funcionais.
2. Verificar a separação de responsabilidades entre os componentes propostos.
3. Avaliar a independência entre domínio, aprendizagem, simulação, persistência e interface.
4. Verificar a viabilidade da execução local e da hospedagem estática, incluindo GitHub Pages.
5. Avaliar as diretrizes de funcionamento offline, persistência e portabilidade dos dados.
6. Avaliar a viabilidade da geração dinâmica e reproduzível de exercícios.
7. Avaliar a testabilidade das regras de negócio e dos mecanismos de avaliação.
8. Verificar se a arquitetura permite a evolução para dispositivos móveis sem comprometer a simplicidade inicial.
9. Identificar riscos técnicos, complexidade desnecessária e decisões arquiteturais prematuras.

**Saída esperada:**

- Descobertas identificadas pelo prefixo `ARC`.
- Recomendações de correção, simplificação ou melhoria.
- Parecer sobre a adequação e a viabilidade das diretrizes técnicas.

### T05 — Consolidar as revisões

**Entrada:**

- Resultados das tarefas T02, T03 e T04.
- `docs/PRD.md`.

**Atividade:**

1. Consolidar as descobertas das três revisões.
2. Eliminar duplicidades.
3. Identificar recomendações conflitantes.
4. Classificar as descobertas por severidade.
5. Distinguir correções necessárias de melhorias opcionais.
6. Identificar descobertas que podem ser tratadas durante incrementos futuros.
7. Organizar as descobertas que necessitam de decisão do Product Owner.
8. Elaborar um parecer geral sobre o PRD.

**Saída esperada:**

- `docs/PRD-REVIEW.md` consolidado.
- Relação de descobertas priorizadas.
- Recomendações de alteração.
- Questões que necessitam de decisão.
- Parecer geral sobre a prontidão do PRD.

**Ponto de controle:** interromper a execução e apresentar os resultados ao Product Owner. Não modificar o PRD sem aprovação.

### T06 — Avaliar e registrar decisões

**Entrada:**

- `docs/PRD-REVIEW.md`.
- Decisões do Product Owner.

**Atividade:**

1. Apresentar as descobertas que necessitam de decisão.
2. Quando necessário, apresentar alternativas, vantagens, desvantagens e recomendação.
3. Registrar as decisões do Product Owner.
4. Identificar as alterações aprovadas.
5. Verificar se permanecem problemas críticos ou de alta severidade sem tratamento.

**Saída esperada:**

- `docs/PRD-REVIEW.md` atualizado com as decisões.
- Relação de alterações autorizadas.
- Relação de descobertas rejeitadas ou adiadas.

**Ponto de controle:** prosseguir somente após a aprovação das alterações e o tratamento das descobertas impeditivas.

### T07 — Revisar o PRD

**Entrada:**

- `docs/PRD.md`.
- `docs/PRD-REVIEW.md` com as decisões registradas.

**Atividade:**

1. Aplicar exclusivamente as alterações aprovadas.
2. Atualizar as seções relacionadas, preservando a consistência global do documento.
3. Preservar os requisitos e decisões não afetados.
4. Evitar alterações editoriais ou estruturais desnecessárias.
5. Registrar a resolução das descobertas correspondentes.

**Saída esperada:**

- `docs/PRD.md` revisado.
- `docs/PRD-REVIEW.md` atualizado com as resoluções.

### T08 — Verificar e encerrar a revisão

**Entrada:**

- PRD revisado.
- Relatório de revisão.
- Decisões do Product Owner.

**Atividade:**

1. Verificar se todas as alterações aprovadas foram aplicadas.
2. Verificar se as alterações introduziram novas inconsistências.
3. Confirmar que não existem descobertas impeditivas sem tratamento.
4. Confirmar que as descobertas adiadas estão devidamente registradas.
5. Emitir parecer final sobre a prontidão do PRD para o início do desenvolvimento.

**Saída esperada:**

- `docs/PRD.md` validado.
- `docs/PRD-REVIEW.md` finalizado.
- Parecer final: aprovado, aprovado com ressalvas ou não aprovado.

Caso sejam identificados novos problemas relevantes, retornar à tarefa correspondente, evitando repetir integralmente o processo.

## 5. Formato do relatório de revisão

O relatório deverá utilizar a seguinte estrutura:

- Identificação do PRD avaliado.
- Resumo executivo.
- Domain & Learning Review.
- Product & Requirements Review.
- Architecture Review.
- Decisões do Product Owner.
- Parecer final.

Cada descoberta deverá seguir o seguinte formato:

### DOM-001 — Título da descoberta

- **Severidade:** Alta.
- **Tipo:** Ambiguidade.
- **Referência:** PRD, seção 4.
- **Problema:** descrição objetiva do problema identificado.
- **Impacto:** consequência para o produto ou desenvolvimento.
- **Recomendação:** alteração ou tratamento proposto.
- **Evidência:** referência ou fundamentação, quando aplicável.
- **Decisão:** Pendente.
- **Estado:** Aberto.

### Classificação de severidade

| Severidade | Descrição |
|---|---|
| Crítica | Compromete a correção do produto ou inviabiliza sua implementação. |
| Alta | Pode comprometer significativamente os objetivos, requisitos ou arquitetura. |
| Média | Problema relevante, mas que não impede o início do desenvolvimento. |
| Baixa | Melhoria pontual, com impacto limitado. |

### Decisões possíveis

- Aceita.
- Rejeitada.
- Adiada.
- Pendente.

### Estados possíveis

- Aberto.
- Resolvido.
- Encerrado.

## 6. Fluxo de execução

```mermaid
flowchart TD
    T01[T01 - Preparar revisão]
    T02[T02 - Domain & Learning]
    T03[T03 - Product & Requirements]
    T04[T04 - Architecture]
    T05[T05 - Consolidar revisões]
    T06[T06 - Decisões do Product Owner]
    G01{Alterações aprovadas?}
    T07[T07 - Revisar PRD]
    T08[T08 - Verificar e encerrar]
    G02{Critérios atendidos?}
    END[PRD validado]

    T01 --> T02
    T01 --> T03
    T01 --> T04
    T02 --> T05
    T03 --> T05
    T04 --> T05
    T05 --> T06
    T06 --> G01
    G01 -->|Não| T06
    G01 -->|Sim| T07
    T07 --> T08
    T08 --> G02
    G02 -->|Não| T06
    G02 -->|Sim| END
```

## 7. Critérios de conclusão

A revisão será considerada concluída quando:

- [ ] As três dimensões de revisão tiverem sido avaliadas.
- [ ] As descobertas estiverem consolidadas e classificadas.
- [ ] As descobertas críticas e de alta severidade tiverem tratamento ou decisão explícita.
- [ ] As ambiguidades impeditivas para o MVP estiverem resolvidas.
- [ ] As alterações aprovadas tiverem sido aplicadas ao PRD.
- [ ] As descobertas rejeitadas ou adiadas estiverem registradas.
- [ ] O PRD revisado tiver sido verificado quanto à consistência.
- [ ] O parecer final estiver registrado.

## 8. Restrições

- Não implementar funcionalidades.
- Não produzir protótipos ou código de produção.
- Não transformar o PRD em uma especificação detalhada do sistema.
- Não ampliar o escopo sem aprovação.
- Não criar artefatos adicionais sem necessidade justificada.
- Não repetir revisões já concluídas, exceto quando alterações relevantes justificarem uma nova avaliação.
- Não considerar a ausência de detalhes de implementação como um defeito do PRD, salvo quando comprometer a compreensão ou a viabilidade do produto.

## 9. Instrução de execução

Executar este plano de forma autônoma até o primeiro ponto de controle, realizando as tarefas T01 a T05.

Apresentar o relatório consolidado ao Product Owner e aguardar suas decisões.

Após a aprovação, executar as tarefas restantes, aplicando somente as alterações autorizadas e verificando os critérios de conclusão.