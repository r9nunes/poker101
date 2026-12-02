# M10 — Probabilidades no pôquer

Este módulo usa cartas conhecidas para mostrar cálculos reproduzíveis. Nas contas de equity, as duas mãos privadas são conhecidas e a partir do flop são enumeradas todas as cartas comunitárias que ainda podem sair. Uma situação com cartas diferentes pode produzir outro resultado. Nenhum cálculo isolado determina qual ação tomar.

## Cartas que podem virar a mão

As **cartas que dão a vitória na próxima carta comunitária (outs)** são as cartas ainda desconhecidas que, se saírem agora, deixam sua melhor mão estritamente à frente da mão conhecida do oponente. Cartas que levam a empate são contadas à parte. Cartas já vistas nas duas mãos e no board não entram na conta.

Imagine que você tem K♠ Q♠ e o oponente tem A♥ A♦. O flop é 2♠ 7♠ 9♦. Há 45 cartas desconhecidas: 52 menos as quatro cartas privadas e as três do flop. Nove espadas ainda não vistas dão a vitória no turn: 3♠, 4♠, 5♠, 6♠, 8♠, 9♠, 10♠, J♠ e A♠. Logo, a chance de receber uma dessas cartas no turn é **9/45 = 20%**.

## Chance de completar o draw

**Odds** descreve a relação entre resultados favoráveis e desfavoráveis. Para calcular a probabilidade de sair uma ou mais cartas de um conjunto fixo de outs em `n` compras sem reposição, use:

`1 − combinações sem nenhum out ÷ combinações possíveis`

No exemplo do flush draw, há 9 outs entre 45 cartas e duas cartas por vir. A chance de aparecer ao menos uma das nove em turn ou river é `1 − C(36, 2) / C(45, 2) = 360/990 ≈ 36,36%`. Esta conta mantém fixo o conjunto de nove cartas: ela não incorpora outs que surjam ou desapareçam por causa da primeira carta.

Essa probabilidade de acertar o conjunto fixo não é necessariamente a probabilidade de ganhar a mão. O oponente pode melhorar, algumas cartas podem gerar empate e outras sequências de cartas também podem vencer.

## Preço para pagar

**Pot odds** compara o pote atual com o valor que falta pagar. Se há 100 fichas no pote — já incluindo a aposta do oponente — e pagar custa 50, o pote após o call será 150. A relação pote atual:call é 2:1. A equity de equilíbrio, supondo vitória ou derrota sem empate e sem rake nem apostas futuras, é `50/150 = 1/3 ≈ 33,33%`.

Esse percentual é um ponto de equilíbrio sob as premissas indicadas, não uma recomendação. A conta não inclui apostas futuras, dinheiro que possa ser ganho em ruas posteriores, rake ou possibilidade de desistência do oponente.

## Equity contra uma mão conhecida

**Equity** é a parcela esperada do pote ao final da mão para uma situação específica. Contra um oponente com mão conhecida, o Poker101 enumera todas as cartas comunitárias restantes do flop até o river. Vitória vale o pote inteiro e empate vale metade para cada jogador. Nesta versão, ranges de mãos e equity pré-flop não são calculados.

No mesmo exemplo do flush draw, a enumeração considera 990 pares possíveis de turn e river. Você vence em 371, perde em 619 e não empata. A equity é `371/990 ≈ 37,47%`. Ela difere dos 36,36% de acertar pelo menos uma das nove cartas descritas: outros runouts também podem deixar sua mão à frente.

## Confira

**Pergunta:** Com 9 outs, 45 cartas desconhecidas e duas cartas por vir, qual é a probabilidade exata de sair ao menos uma carta do conjunto fixo de outs?

**Resposta:** `1 − C(36, 2)/C(45, 2) = 360/990 ≈ 36,36%`. A aproximação “9 × 4 = 36%” fica próxima, mas não é a enumeração exata e não modela mudanças no conjunto de outs.

**Pergunta:** Se o pote atual é 100 e pagar custa 50, qual é a equity de equilíbrio antes de considerar apostas futuras ou rake?

**Resposta:** `50/(100+50) = 1/3 ≈ 33,33%`, supondo que não haja empate. Isso descreve o preço do call sob as premissas; sozinho, não recomenda pagar ou desistir.

## Referências

- [PokerStars Learn — Como calcular outs](https://www.pokerstars.com/poker/learn/lesson/calculating-outs/): definição de outs e aproximação da regra de 4 e 2; os cálculos deste módulo usam enumeração explícita.
- [PokerStars Learn — Pot odds explicadas](https://www.pokerstars.com/poker/learn/lesson/pot-odds/): relação entre o pote, o valor do call e a equity de equilíbrio.
- [PokerStars — Glossário de pôquer](https://www.pokerstars.com/poker/terms/): definições de equity e termos de pôquer.

## Consulta rápida

[Abrir consulta rápida de No-Limit](../quick-reference.md) · [Consultar o glossário](../../v1/glossary.md)
