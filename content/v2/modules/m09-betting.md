# M09 — Apostas, fichas e potes

As apostas deste material usam **No-Limit Texas Hold’em** e fichas virtuais. “No-Limit” não significa que alguém possa apostar sem limite: em uma mão, a pessoa pode apostar ou aumentar até o total de fichas que tem no stack.

## Stack, aposta e pote

- O **stack** é o conjunto de fichas que a pessoa tem disponível na mão.
- A **aposta atual** é o maior total que alguém colocou na rodada de apostas em andamento. Cada nova rodada começa uma contagem de apostas própria.
- A **contribuição** de uma pessoa soma as fichas que ela colocou no pote durante a mão, inclusive em rodadas anteriores.
- O **pote** reúne as fichas em disputa. Se todos desistem menos uma pessoa, ela ganha o pote sem showdown. Se há showdown, as mãos elegíveis são comparadas.

Uma **aposta (bet)** abre a ação voluntária numa rodada sem aposta. Um **aumento (raise)** é feito quando já existe aposta. A abertura mínima é o valor do big blind. Para aumentar, o incremento deve ser ao menos igual ao último aumento completo da rodada. Por exemplo: se alguém aposta 4 fichas e outra pessoa aumenta para 12, o aumento foi de 8; o próximo aumento completo deve acrescentar ao menos 8, chegando a pelo menos 20.

## All-in e aumentos curtos

Se uma pessoa aposta todas as fichas com um total menor que o necessário para igualar, ela fica all-in pelo valor que conseguiu colocar. Os demais não podem exigir que ela complete o pagamento.

Um all-in abaixo do aumento mínimo pode ser permitido, mas não necessariamente reabre a ação para quem já agiu. Aumentos curtos sucessivos podem se somar: se o valor adicional que uma pessoa enfrenta desde sua última ação alcançar um aumento completo, a ação reabre para ela. Mesmo nesse caso, o aumento mínimo continua baseado no último aumento completo da rodada. A regra evita que um aumento incompleto, isolado, seja tratado como aumento completo.

## Limite de potes secundários na V2

Quando uma pessoa fica all-in, ela só pode disputar a parte do pote coberta pelas fichas que colocou. Se as outras pessoas continuam apostando além desse valor, pode surgir um **pote secundário (side pot)**, disputado apenas por quem contribuiu para ele.

As regras não mudam para esconder esse caso: a simulação V2 apresenta apenas situações que não exigem pote secundário. Não existe uma regra simplificada para esse cenário; o estudo e a resolução de potes secundários ficam para uma versão posterior.

## Confira

**Pergunta:** Depois de cada uma já ter colocado 10 fichas no pote, A fica all-in com 10. B e C colocam mais 6 fichas cada e continuam disputando entre si. A pode ganhar essas 6 fichas adicionais?

**Resposta:** Não. Ela não colocou fichas para cobrir esse valor e não pode ganhar a parte que B e C apostaram além da contribuição dela. Esse estado exige um pote secundário, que não é apresentado na simulação V2.

## Consulta rápida

[Abrir consulta rápida de No-Limit](../quick-reference.md) · [Consultar o glossário](../../v1/glossary.md)

## Referências

- [PokerStars Learn — Regras de Texas Hold’em](https://www.pokerstars.com/poker/learn/lesson/texas-holdem-rules/): visão introdutória das rodadas, apostas e stacks.
- [Poker Tournament Directors Association — Regras 2026, v1.1](https://www.pokertda.com/view-poker-tda-rules/): regras de heads-up, aumentos, reabertura de apostas e potes. A referência é usada para regras da mão; procedimentos de torneio ficam fora do escopo.
