# PRD — Poker101

## 1. Visão do produto

Poker101 é uma ferramenta interativa de aprendizagem de poker, voltada principalmente a iniciantes. Combina teoria, exercícios dinâmicos, feedback e simulações para ensinar progressivamente os fundamentos e, em versões posteriores, regras e decisões mais complexas.

O foco é ensinar a jogar poker, não oferecer uma plataforma de partidas por dinheiro ou um jogo completo contra pessoas.

## 2. Problema

Materiais gratuitos sobre poker — como vídeos, artigos, cursos e simuladores — podem deixar o aprendizado fragmentado, passivo e pouco estruturado. Iniciantes precisam aprender regras e terminologia, reconhecer padrões e praticar repetidamente para consolidar os conceitos.

Simuladores tradicionais permitem jogar, mas nem sempre oferecem exercícios focados, explicações e acompanhamento das dificuldades. O Poker101 organiza esses recursos numa experiência progressiva e autônoma.

## 3. Objetivos

- Ensinar poker de forma prática, progressiva e interativa.
- Integrar teoria, exemplos, exercícios e simulações.
- Desenvolver habilidades por meio da prática e da repetição.
- Gerar exercícios variados, com correção e feedback explicativo.
- Registrar o desempenho por assunto e, numa versão futura, recomendar revisões.
- Permitir aprendizagem autônoma, sem depender de professores ou outros jogadores.
- Oferecer uma ferramenta gratuita, local e sem serviços externos para suas funções principais.

## 4. Público-alvo

- Pessoas sem conhecimento prévio de poker.
- Jogadores iniciantes que desejam consolidar os fundamentos.
- Jogadores ocasionais que desejam revisar conceitos e desenvolver habilidades específicas.

O conteúdo inicial é sobre Texas Hold’em. A interface e os materiais serão em português; termos usuais em inglês serão apresentados com equivalentes em português e reunidos em glossário.

## 5. Princípios do produto

- **Aprendizagem ativa:** aprender fazendo, não apenas lendo.
- **Progressão:** avançar dos fundamentos para situações mais complexas.
- **Autonomia com orientação:** sugerir uma sequência de aprendizagem e permitir que a pessoa escolha outro assunto para começar.
- **Repetição:** praticar conceitos em exercícios variados.
- **Feedback imediato:** explicar erros e acertos.
- **Simplicidade:** priorizar funcionalidades que contribuam diretamente para o aprendizado.
- **Privacidade:** manter o progresso local e não exigir cadastro ou autenticação.
- **Segurança:** usar exclusivamente fichas virtuais, sem envolver dinheiro real.

## 6. Modos de utilização

### 6.1. Aprender

Apresentar conteúdos didáticos organizados por assuntos e versões. Os conteúdos poderão incluir conceitos, definições, explicações, exemplos, exercícios contextualizados e glossário. A pessoa poderá seguir a sequência recomendada ou escolher outro assunto disponível.

### 6.2. Treinar

Permitir a prática de assuntos específicos. A pessoa poderá selecionar assuntos e configurar a quantidade e a dificuldade dos exercícios, respeitando as capacidades disponíveis em cada versão. Os exercícios serão gerados quando possível, corrigidos automaticamente quando houver resposta objetiva e acompanhados de explicações.

### 6.3. Revisar

Na V1 e na V2, a pessoa poderá escolher conteúdos e assuntos para rever. A recomendação automática de exercícios e conteúdos com base no histórico, incluindo revisão espaçada, está prevista para a V3.

### 6.4. Simular

A partir da V2, apresentar simulações guiadas de Texas Hold’em que aplicam as regras reais de No-Limit Texas Hold’em às situações apresentadas. Para limitar o escopo, a V2 deverá gerar apenas situações válidas que não exijam potes secundários. Na V3, ampliar a cobertura para incluir essas e outras situações antes adiadas.

## 7. Conteúdo programático

| Módulo | Assunto | Habilidades desenvolvidas | Versão inicial |
|---|---|---|---|
| M00 | Primeiros passos no Texas Hold’em | Compreender objetivo, participantes, estrutura geral de uma mão e vocabulário inicial. | V1 |
| M01 | Cartas e baralho | Reconhecer valores, naipes e nomenclaturas e compreender o uso de cartas próprias e comunitárias. | V1 |
| M02 | Combinações de mãos | Identificar categorias de mãos. | V1 |
| M03 | Hierarquia das mãos | Ordenar e comparar combinações. | V1 |
| M04 | Desempates | Aplicar critérios de desempate e kickers. | V1 |
| M05 | Cartas comunitárias | Identificar a melhor mão de cinco cartas entre até sete disponíveis. | V1 |
| M06 | Ações | Compreender fold (desistir), check (mesa), call (pagar), bet (apostar), raise (aumentar a aposta) e all-in (apostar todas as fichas), segundo as regras reais de No-Limit Texas Hold’em, nas situações suportadas. | V2 |
| M07 | Rodadas | Compreender pré-flop, flop, turn, river e showdown (revelação das mãos). | V2 |
| M08 | Posições | Compreender dealer (botão), blinds (apostas obrigatórias), posições e ordem de atuação. | V2 |
| M09 | Apostas | Compreender fichas, stacks (pilhas de fichas), potes e valores de apostas segundo No-Limit Texas Hold’em. | V2; situações com potes secundários na V3 |
| M10 | Probabilidades | Compreender outs, odds, pot odds e equity, com premissas explicitadas nos exercícios. | V2 |
| M11 | Estratégia básica | Avaliar mãos iniciais, posições e decisões básicas em situações válidas de No-Limit Texas Hold’em. | V2 |
| M12 | Simulação integrada | Aplicar os conhecimentos em situações válidas de No-Limit Texas Hold’em. | V2; situações com potes secundários na V3 |

Os módulos poderão ser ampliados e reorganizados sem exigir mudanças significativas no núcleo da aplicação. M00 apresenta os primeiros passos em página própria antes de M01; M01 continua dedicado a cartas e baralho. A V2 usa as regras reais de No-Limit Texas Hold’em; sua limitação está na variedade de situações geradas, não na alteração das regras.

## 8. Requisitos funcionais

### RF01 — Conteúdo didático (V1–V3)

Disponibilizar conteúdos teóricos organizados por módulos e assuntos, com exemplos e glossário. Na V1, incluir uma introdução ao objetivo do jogo, às cartas próprias e comunitárias, ao fluxo geral de uma mão e às formas de vencê-la, sem ensinar em detalhe as regras de apostas. A V1 também cobre cartas e mãos; a V2 acrescenta regras, posições, apostas, probabilidades e decisões estratégicas segundo No-Limit Texas Hold’em; a V3 acrescenta conteúdos necessários à revisão adaptativa e à cobertura de situações avançadas.

Na V1, o conteúdo de cartas deve permitir reconhecer valores, figuras e naipes apresentados por símbolo e nome; esclarecer que o ás tem o maior valor, mas pode ser usado como baixo somente em A-2-3-4-5; e explicar os nomes das rodadas comunitárias e o momento geral em que ocorrem. Ao apresentar a hierarquia das mãos, explicar brevemente que a ordem acompanha a frequência relativa das combinações, sem exigir cálculos de probabilidade. Explicar termos necessários ao entendimento, como *showdown*, e nomes usuais de sequências, como Broadway e wheel, nos exemplos em que aparecem. Exemplos de empate e de seleção da melhor mão devem explicitar por que as cartas privadas não alteram o resultado quando a melhor mão já está integralmente na mesa.

O conteúdo deve usar português claro, rótulos “Pergunta” e “Resposta” nos blocos de conferência, e uma nomenclatura consistente para traduções e termos de poker em inglês. Termos usuais em inglês devem ser explicados no glossário; no texto, apresentar o equivalente em português e o termo inglês na primeira ocorrência relevante, usando depois o português quando não houver motivo didático para repetir o inglês. Referências complementares devem ser incluídas quando enriquecerem o assunto, após verificar sua relevância e se o link está acessível.

### RF02 — Geração de exercícios (V1–V3)

Gerar situações válidas, variadas e adequadas ao assunto, à habilidade e à dificuldade disponíveis em cada versão. Nos exercícios de treino, orientar a geração ao assunto/habilidade selecionados, sem fixar algoritmos ou pesos no PRD. Quando o objetivo de um exercício de V2 for ensinar probabilidades, explicitar as premissas e usar a distribuição natural pertinente. As situações de jogo deverão seguir as regras reais de No-Limit Texas Hold’em, ainda que a variedade gerada seja limitada. As capacidades evoluem assim:

- **V1:** cartas, combinações, hierarquia, comparação, empates e escolha da melhor mão entre cinco e sete cartas.
- **V2:** regras, ações, posições, ordem de atuação, probabilidades e decisões em um conjunto restrito de situações válidas de No-Limit Texas Hold’em.
- **V3:** seleção adaptativa de exercícios e ampliação das situações de no-limit, inclusive potes secundários.

Na V1, as sessões devem distribuir a prática de modo a cobrir com equilíbrio as categorias selecionadas, evitando concentração persistente em poucas categorias. A especificação do incremento definirá o que conta como equilíbrio e como tratar sessões curtas, seleção parcial de categorias e repetição.

### RF03 — Tipos de exercícios (V1–V3)

Suportar os tipos correspondentes à versão disponível:

- **V1:** identificar e ordenar combinações; comparar mãos; identificar empate; selecionar as cinco melhores cartas disponíveis.
- **V2:** identificar ações permitidas pelas regras de no-limit, a próxima etapa ou pessoa a atuar, calcular probabilidades básicas e tomar decisões em situações válidas simuladas.
- **V3:** incluir situações de revisão adaptativa e situações de no-limit que dependam de potes secundários ou que tenham sido adiadas da V2.

Nos exercícios de comparação de mãos da V1, apresentar as cartas comunitárias e as cartas privadas de cada pessoa junto à pergunta, para que a situação possa ser resolvida sem depender de informação implícita.

### RF04 — Correção e feedback (V1–V3)

Corrigir automaticamente exercícios com respostas objetivas e explicar a resposta correta e os critérios utilizados. Aceitar todas as respostas objetivamente válidas para a situação, inclusive seleções diferentes de cartas que resultem numa mão de força equivalente. Na V2, em exercícios estratégicos, distinguir ações inválidas, possíveis e recomendadas, explicitando as premissas usadas. Na V3, usar o histórico para selecionar revisões, sem substituir a explicação de cada resposta.

### RF05 — Sessões de treinamento (V1–V3)

Permitir configurar sessões conforme os recursos disponíveis em cada versão:

- **V1:** selecionar assunto ou assuntos, quantidade, dificuldade e modo contínuo ou com quantidade definida.
- **V2:** usar sessões com exercícios de regras, probabilidades e simulação.
- **V3:** priorizar assuntos que necessitem de revisão com base no histórico, incluindo frequência de erros e tempo desde a última prática.

### RF06 — Progressão de dificuldade (V1–V3)

Disponibilizar diferentes níveis de dificuldade. Na V1, a dificuldade poderá variar pela complexidade das mãos, quantidade de informação e necessidade de desempate. Na V2, poderá variar também pelo contexto de regras e simulação. Na V3, a seleção poderá considerar o histórico de aprendizagem.

### RF07 — Acompanhamento do aprendizado (V1–V3)

Registrar o progresso localmente:

- **V1:** exercícios realizados e acertos e erros por assunto entre sessões.
- **V2:** histórico de sessões e evolução do desempenho.
- **V3:** estimativa de domínio por assunto e dados usados pela revisão adaptativa.

### RF08 — Revisão adaptativa (V3)

Na V3, recomendar exercícios e conteúdos com base no histórico, priorizando assuntos com menor domínio ou que necessitem de revisão. A arquitetura e os dados das versões anteriores deverão permitir essa evolução, sem exigir recomendações automáticas na V1 ou na V2.

### RF09 — Simulação guiada (V2–V3)

Na V2, simular uma mão de Texas Hold’em apresentando progressivamente cartas, jogadores, posições, apostas e ações disponíveis, e explicar as regras e consequências. Aplicar as regras reais de No-Limit Texas Hold’em a todas as situações apresentadas. Ao fim de um showdown, identificar as categorias das melhores combinações do usuário e do oponente. Incluir empates e divisão do pote; restringir a geração a situações válidas que não exijam potes secundários. Na V3, ampliar a cobertura para incluir situações com potes secundários e outras situações de no-limit adiadas da V2.

### RF10 — Consulta rápida (V1–V3)

Disponibilizar material de referência acessível durante o aprendizado: ranking das mãos, glossário e regras cobertas pela versão. A V1 cobre mãos e cartas; a V2 acrescenta ações, rodadas e posições; a V3 amplia a referência conforme as regras de no-limit.

### RF11 — Gerenciamento do progresso (V1–V2)

Na V1, permitir consultar e reiniciar o progresso local. Na V2, acrescentar exportação e importação para backup e transferência manual entre dispositivos ou navegadores.

### RF12 — Identificação de versões (versão a definir)

Exibir na interface, de forma distinguível, o identificador do build da aplicação e a versão/edição do material didático em uso. Manter os identificadores em fonte consistente para que possam ser atualizados sem ambiguidade. O formato visual e a regra de incremento serão definidos no ticket.

## 9. Requisitos não funcionais e de distribuição

- **RNF01 (V1–V3) — Usabilidade:** interface simples, intuitiva e adequada a iniciantes. A navegação entre módulos deve levar o conteúdo recém-aberto ao início visível da área de leitura e exibir o mesmo identificador Mxx que aparece no título do conteúdo, incluindo o M00 introdutório. Em exercícios de ordenação, a interação deve permitir escolher/reordenar cada item sem a etapa repetida de abrir um menu e depois selecionar uma opção. Blocos de conferência devem ocultar a resposta até a pessoa pedir para revelá-la. Cada módulo deve oferecer acesso direto à prática relacionada. Na configuração e resolução de exercícios, reduzir espaço vertical desnecessário e manter o enunciado e as opções visíveis juntos quando o tamanho da tela permitir, sem prejudicar legibilidade ou acessibilidade.
- **RNF02 (V1–V3) — Portabilidade:** execução em navegadores modernos, por servidor local simples ou em hospedagem Web estática, sem instalação para acessar a versão hospedada.
- **RNF03 — Funcionamento offline (V1 local; V3 hospedado, opcional):** as funcionalidades locais principais deverão funcionar sem conexão com a internet quando executadas pelo servidor local. Na versão hospedada, o suporte offline poderá ser acrescentado na V3 por meio de PWA.
- **RNF04 (V1–V3) — Privacidade e dados:** não exigir cadastro, autenticação ou envio de dados pessoais. O progresso deverá permanecer local no navegador; sua exportação ou importação só ocorrerá por ação da pessoa, conforme RF11. Preservar os dados em atualizações da aplicação quando continuarem disponíveis no mesmo navegador e contexto de armazenamento. Se uma mudança concreta no formato dos dados exigir, implementar compatibilidade ou migração pontual. Isso não garante recuperação após a pessoa apagar os dados ou mudar de navegador, dispositivo ou origem.
- **RNF05 (V1–V3) — Correção:** regras de poker e mecanismos de avaliação deverão ser verificáveis por testes automatizados.
- **RNF06 (V1–V3) — Extensibilidade:** permitir adicionar conteúdos, exercícios e recursos sem exigir mudanças significativas no núcleo.
- **RNF07 (V1–V3) — Desempenho:** gerar e corrigir exercícios sem atrasos perceptíveis.
- **RNF08 (V1–V3) — Reprodutibilidade:** guardar os dados concretos suficientes para recriar exatamente um exercício gerado e apoiar a investigação de erros e testes. Não é necessário versionar geradores ou implementar reprodução histórica genérica.
- **RNF09 (V1–V3) — Independência:** as funções principais não deverão depender de backend, serviços de inteligência artificial ou serviços externos.
- **RNF10 — Responsividade e interação (V1–V3):** desde a V1, considerar diferentes tamanhos de tela e interações por mouse, teclado e toque. Priorizar computadores inicialmente e evitar decisões que impeçam o uso futuro em smartphones e tablets. A otimização completa da experiência móvel poderá evoluir depois da V1.

## 10. Diretrizes técnicas

A solução deverá atender aos requisitos de distribuição, privacidade, funcionamento offline e compatibilidade definidos na seção 9. O núcleo da aplicação será executado no lado do cliente. Desde a V1, a separação entre regras e interface deverá permitir evoluir a cobertura sem reescrever o núcleo. As regras reais de no-limit serão usadas nas situações suportadas pela V2; a V3 ampliará a cobertura.

As responsabilidades deverão ser separadas em módulos lógicos da aplicação, sem serviços separados na V1:

| Módulo lógico | Responsabilidade |
|---|---|
| Poker Engine | Representação de cartas, baralho, mãos e regras. Na V2, aplicar regras reais de no-limit às situações suportadas; permitir ampliar a cobertura na V3. |
| Learning Engine | Geração e correção de exercícios, orientadas aos assuntos selecionados; implementar seleção adaptativa somente na V3. |
| Simulation Engine | Gerenciamento de estados e situações de jogo, a partir da V2. |
| Content | Conteúdo didático, glossário e exemplos. |
| Progress | Registro do progresso e dos dados concretos de exercícios necessários à reprodução; armazenar dados necessários à evolução sem antecipar um subsistema adaptativo. |
| Interface | Apresentação dos conteúdos, exercícios e simulações. |

A preparação para evoluções futuras deverá ocorrer por separação de responsabilidades, baixo acoplamento e preservação dos dados necessários. Implementar somente as abstrações usadas pela versão corrente; evoluir ou refatorar quando uma necessidade concreta surgir. Não construir antecipadamente subsistemas genéricos para versões futuras. O núcleo deverá ser independente da interface. Não há serviços separados planejados para V1–V3; após essas versões, essa possibilidade poderá ser reconsiderada se requisitos concretos justificarem. Uma interface CLI também poderá ser considerada futuramente. As escolhas de tecnologia permanecem abertas aos incrementos, desde que atendam aos requisitos deste PRD. Sugestões não obrigatórias: TypeScript; HTML e CSS; Markdown e JSON para conteúdo; localStorage ou IndexedDB para persistência; Vitest para testes automatizados.

## 11. Versões e evolução do produto

As versões indicam a ordem de entrega das capacidades, não datas de lançamento. Os requisitos permanecem no escopo do produto, salvo os itens explicitamente indicados como fora de escopo.

### V1 — Fundamentos e progresso básico

- Módulos M00–M05: primeiros passos, cartas, combinações, hierarquia, desempates e cartas comunitárias. M00 apresenta o objetivo do jogo, cartas próprias/comunitárias, fluxo geral de uma mão e formas de vencer em página própria antes do M01; não inclui simulação.
- Exercícios objetivos de identificação, ordenação e comparação de mãos, empates e melhor mão entre cinco e sete cartas.
- Conteúdo em português, termos de poker em inglês acompanhados de equivalentes em português e glossário.
- Correção automática e feedback explicativo para exercícios objetivos.
- Sequência de aprendizagem sugerida, com liberdade para escolher outro assunto disponível.
- Sessões básicas de treino e registro local de acertos e erros por assunto entre sessões.
- Consulta e reinício do progresso local.
- Reprodução exata dos exercícios gerados para investigação e testes.
- Módulos lógicos preparados para evoluções posteriores; sem serviços separados.

### V2 — No-Limit Texas Hold’em: simulação guiada, probabilidades e estratégia básica

- Módulos M06–M12 com regras reais de No-Limit Texas Hold’em para todas as situações geradas. Restringir a geração a um conjunto de situações válidas que não exijam potes secundários; não modificar as regras para simplificar a implementação.
- Ações, posições, rodadas, potes e simulação guiada de uma mão, limitados às situações suportadas.
- Empates e divisão do pote; a geração evita situações que exijam potes secundários, conforme o item anterior.
- Exercícios básicos de probabilidades e decisões estratégicas, com premissas explícitas.
- Sessões de treino para os novos assuntos e histórico de sessões.
- Exportação e importação do progresso para backup e transferência manual.

### V3 — Revisão adaptativa e ampliação das situações de no-limit

- Recomendações de exercícios e conteúdos com base no desempenho, incluindo revisão espaçada.
- Estimativa de domínio por assunto e progressão adaptativa.
- Ampliação da cobertura da engine e da simulação para situações de no-limit adiadas da V2, incluindo potes secundários. As regras de no-limit já são a referência da V2.

## 12. Evoluções posteriores à V3

Ideias sem versão definida neste PRD:

- Simulação de partidas completas contra jogadores simulados.
- Jogadores simulados com diferentes comportamentos.
- Análise de decisões tomadas durante uma partida.
- Suporte a outras modalidades de poker.
- Interface CLI.
- Internacionalização.

## 13. Fora do escopo

- Apostas com dinheiro real.
- Integração com plataformas de poker.
- Partidas multiplayer online.
- Rankings públicos e competições.
- Monetização.
- Autenticação e sincronização em nuvem.
- Estratégias avançadas baseadas em GTO.
- Implementação de um solver de poker.
- Assistência durante partidas reais.

## 14. Critérios de sucesso

O sucesso será acompanhado pela evolução do aprendizado, não pela quantidade de partidas vencidas ou fichas acumuladas. Não se estabelecem metas numéricas de desempenho neste PRD.

- **V1:** uma pessoa iniciante consegue explicar o objetivo e o fluxo geral de uma mão, reconhecer e classificar mãos, comparar mãos com critérios de desempate, escolher a melhor mão entre até sete cartas e consultar seus acertos e erros por assunto ao longo de sessões.
- **V2:** a pessoa compreende ações, posições e sequência de uma mão de Texas Hold’em seguindo regras de no-limit nas situações suportadas e participa de uma simulação guiada; resolve exercícios básicos de probabilidade e decisões conforme as premissas apresentadas.
- **V3:** a pessoa pode revisar assuntos recomendados com base no próprio histórico e praticar situações de no-limit que incluem potes secundários e outras situações adiadas da V2.

## 15. Proposta de valor

Uma ferramenta de aprendizagem de poker que combina teoria, exercícios gerados dinamicamente, feedback, repetição e simulação, permitindo que qualquer pessoa aprenda a jogar de forma estruturada, progressiva e autônoma.

**Aprender. Praticar. Revisar. Simular.**
