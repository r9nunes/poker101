# Poker Engine — núcleo de mãos e No-Limit

Este módulo não depende da interface nem de bibliotecas externas. Cartas e baralho ficam em `cards.js`; classificação e comparação ficam em `hand-evaluator.js`; estados e ações de No-Limit ficam em `no-limit.js`. O ponto de entrada é `index.js`.

## Modelo de carta

Uma carta é `{ rank, suit }`. Valores são números de 2 a 14 (11 = valete, 12 = dama, 13 = rei, 14 = ás); naipes são `clubs`, `diamonds`, `hearts` e `spades`. `card()` também aceita nomes como `"ace"`, `"K"` e `"10"`. Naipes identificam a carta física, mas nunca participam da força da mão.

## API

- `createDeck()` cria um baralho novo com 52 cartas.
- `evaluateFiveCardHand(cards)` classifica exatamente cinco cartas distintas.
- `evaluateBestHand(cards)` encontra a melhor seleção de cinco cartas entre cinco e sete.
- `compareHands(left, right)` devolve `1` se a esquerda vence, `-1` se a direita vence e `0` em caso de empate.
- `compareEvaluations(left, right)` compara resultados já avaliados com a mesma convenção de sinal.
- `createHand({ players, buttonSeat, smallBlind, bigBlind, deck })` cria um estado imutável, posta os blinds e distribui duas cartas privadas. O `deck` é ordenado do topo para o fundo; pode ser injetado para reprodutibilidade. Se as cartas privadas forem informadas nos jogadores, o deck deve conter somente as cartas restantes.
- `legalActions(state)` lista os nomes de ações disponíveis ao próximo jogador. Para `bet` e `raise`, passe `toAmount` como o total que a pessoa pretende ter contribuído na rodada, não como valor adicional.
- `applyAction(state, playerId, action, options)` aplica `fold`, `check`, `call`, `bet`, `raise` ou `all-in` e retorna um novo estado. Comando fora de turno ou ilegal lança erro sem alterar o estado anterior.
- `resolveShowdown(state)` avalia as mãos, encontra vencedores e devolve pagamentos; fichas ímpares vão à primeira pessoa empatada à esquerda do botão. Vitória por desistência já retorna o pagamento no resultado do estado. Um estado que precise de pote secundário retorna `unsupported` e não é liquidado.
- `calculateOuts({ playerCards, opponentCards, board })` enumera cartas que deixam a mão do jogador estritamente à frente da mão conhecida do oponente na próxima carta comunitária; cartas que empatam ficam separadas.
- `calculateDrawOdds({ outCards, knownCards, cardsToCome })` calcula a chance exata de obter uma ou mais cartas de um conjunto fixo de outs em uma ou duas compras sem reposição. O conjunto de outs não é recalculado após a primeira compra.
- `calculatePotOdds({ callAmount, pot })` calcula a equity de equilíbrio do call como `callAmount / (pot + callAmount)`, sem rake ou apostas futuras.
- `calculateEquity({ playerCards, opponentCards, board })` enumera exatamente todos os runouts restantes contra uma mão conhecida a partir do flop; cada empate conta como metade do pote. `board` deve ter de três a cinco cartas para manter a enumeração local responsiva. Ranges e equity pré-flop não são suportados nesta versão.

Os resultados incluem `category`, `label`, `tiebreak` e as cinco cartas selecionadas. Em empates, a seleção devolvida pode variar, mas `category` e `tiebreak` são iguais. Entradas com quantidade inválida, carta malformada ou carta física repetida lançam erro.

```js
import { card, evaluateBestHand, compareHands } from "./index.js";

const hand = [
  card("ace", "spades"), card("king", "spades"), card("queen", "spades"),
  card("jack", "spades"), card(10, "spades"), card(2, "clubs"), card(3, "hearts"),
];
const result = evaluateBestHand(hand); // category: "straight-flush", tiebreak: [14]
```

O motor de apostas permanece separado do avaliador de mãos. Os estados que exigem pote secundário não são suportados nesta entrega; nenhuma ficha é silenciosamente liquidada como pote único.
