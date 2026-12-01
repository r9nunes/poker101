# Poker Engine — núcleo de mãos (V1)

Este módulo não depende da interface nem de bibliotecas externas. Cartas e baralho ficam em `cards.js`; classificação e comparação ficam em `hand-evaluator.js`. O ponto de entrada é `index.js`.

## Modelo de carta

Uma carta é `{ rank, suit }`. Valores são números de 2 a 14 (11 = valete, 12 = dama, 13 = rei, 14 = ás); naipes são `clubs`, `diamonds`, `hearts` e `spades`. `card()` também aceita nomes como `"ace"`, `"K"` e `"10"`. Naipes identificam a carta física, mas nunca participam da força da mão.

## API

- `createDeck()` cria um baralho novo com 52 cartas.
- `evaluateFiveCardHand(cards)` classifica exatamente cinco cartas distintas.
- `evaluateBestHand(cards)` encontra a melhor seleção de cinco cartas entre cinco e sete.
- `compareHands(left, right)` devolve `1` se a esquerda vence, `-1` se a direita vence e `0` em caso de empate.
- `compareEvaluations(left, right)` compara resultados já avaliados com a mesma convenção de sinal.

Os resultados incluem `category`, `label`, `tiebreak` e as cinco cartas selecionadas. Em empates, a seleção devolvida pode variar, mas `category` e `tiebreak` são iguais. Entradas com quantidade inválida, carta malformada ou carta física repetida lançam erro.

```js
import { card, evaluateBestHand, compareHands } from "./index.js";

const hand = [
  card("ace", "spades"), card("king", "spades"), card("queen", "spades"),
  card("jack", "spades"), card(10, "spades"), card(2, "clubs"), card(3, "hearts"),
];
const result = evaluateBestHand(hand); // category: "straight-flush", tiebreak: [14]
```

## Evolução prevista

O código cobre somente o domínio de cartas e a força de mãos, escopo de T-001/V1. Na V2, regras de No-Limit devem ser acrescentadas como responsabilidades próprias do Poker Engine, consumindo este modelo de cartas e comparações. Apostas, potes, jogadores, estados de rodada e simulação não devem ser embutidos no avaliador de mãos. Esta nota é uma fronteira de módulo, não uma implementação antecipada dessas regras.
