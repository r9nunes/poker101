# Consulta rápida — No-Limit Texas Hold’em

## Rodadas e cartas

| Etapa | Cartas comunitárias abertas | O que acontece |
|---|---:|---|
| Pré-flop | Nenhuma | Cada pessoa recebeu duas cartas privadas; os blinds já foram colocados e ocorre a primeira rodada de apostas. |
| Flop | 3 | As três primeiras cartas comunitárias são abertas; ocorre uma rodada de apostas. |
| Turn | 1 (quarta no total) | Abre-se a quarta carta comunitária; ocorre uma rodada de apostas. |
| River | 1 (quinta e última) | Abre-se a quinta carta comunitária; ocorre a rodada final de apostas. |
| Showdown | Sem novas cartas | Se restarem duas ou mais pessoas, as mãos são reveladas e comparadas. Uma mão também pode acabar antes quando todas menos uma pessoa desistem. |

## Ações disponíveis

| Ação | Quando pode ocorrer | Efeito |
|---|---|---|
| Desistir (fold) | Quando a pessoa decide sair da mão | Deixa de disputar o pote; as fichas já contribuídas permanecem. |
| Mesa (check) | Quando não há aposta a pagar | Passa a vez sem apostar e continua na mão. |
| Pagar (call) | Quando há aposta a igualar | Coloca até o valor devido, limitado ao stack. |
| Apostar (bet) | Quando ainda não há aposta voluntária na rodada | Abre a aposta; mínimo de um big blind, até o stack. No pré-flop, os blinds já abriram a aposta. |
| Aumentar (raise) | Quando há uma aposta para aumentar e a ação não está fechada | Eleva o total da aposta; o incremento mínimo é o último aumento completo da rodada. |
| All-in | Quando a pessoa coloca todas as fichas restantes | Pode ser uma aposta, um aumento ou um pagamento. Um all-in curto não completa automaticamente o aumento mínimo nem reabre a ação. |

## Posições e ordem

- O botão marca a posição do dealer nominal e avança uma pessoa a cada mão.
- Blind pequeno: pessoa imediatamente à esquerda do botão. Blind grande: pessoa seguinte.
- Pré-flop com três ou mais pessoas: primeiro a agir é quem está à esquerda do big blind; o big blind pode agir por último se a aposta não voltar aumentada.
- Pós-flop: primeira pessoa ainda na mão à esquerda do botão.
- Heads-up: botão é o blind pequeno, age primeiro no pré-flop e por último nas rodadas seguintes.

## Fichas, apostas e potes

- **Stack:** fichas disponíveis para aquela mão.
- **Contribuição:** fichas colocadas pela pessoa ao longo da mão.
- **Aposta atual:** maior total contribuído na rodada em andamento; uma rodada nova reinicia essa contagem.
- **Pote:** soma das fichas em disputa.
- **Aumento mínimo:** pelo menos o tamanho do último aumento completo na rodada. Um all-in curto isolado não reabre a ação para quem já agiu e ainda não enfrenta um aumento completo. Aumentos curtos sucessivos podem reabri-la quando, desde a última ação dessa pessoa, o total adicional que ela enfrenta alcança um aumento completo. Depois disso, o próximo aumento mínimo continua baseado no último aumento completo da rodada (Poker TDA, regra 49-A).
- **Pote secundário:** pode ser necessário quando uma pessoa all-in não consegue cobrir apostas adicionais que outras pessoas continuam disputando. As situações da simulação V2 não exigem potes secundários; o motor não trata essas situações como um pote único.

## Referências complementares

- [PokerStars Learn — Regras de Texas Hold’em](https://www.pokerstars.com/poker/learn/lesson/texas-holdem-rules/)
- [Poker Tournament Directors Association — Regras 2026, v1.1](https://www.pokertda.com/view-poker-tda-rules/)
