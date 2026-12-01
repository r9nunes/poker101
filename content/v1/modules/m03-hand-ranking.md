# M03 — Hierarquia das mãos

As categorias têm esta ordem, da mais fraca para a mais forte:

**carta alta < um par < dois pares < trinca < sequência < flush (cinco do mesmo naipe) < trinca e par (full house) < quadra < sequência do mesmo naipe (straight flush)**

O símbolo `<` quer dizer “é mais fraca que”. Compare primeiro a categoria. Qualquer flush vence qualquer sequência; qualquer trinca e par (full house) vence qualquer flush. O valor das cartas só desempata quando as categorias são iguais.

Essa hierarquia também acompanha a frequência das combinações: entre mãos de cinco cartas, as categorias mais fortes são menos comuns. Aqui basta entender essa relação; não é necessário calcular probabilidades.

## Exemplo: categoria primeiro

- Pessoa A: par de reis (K-K) e três outras cartas.
- Pessoa B: dois pares (por exemplo, 4-4 e 2-2) e uma quinta carta.

A pessoa B vence porque dois pares é uma categoria mais forte que um par. Não é necessário comparar as cartas restantes.

## Quando a categoria empata

Se duas pessoas tiverem a mesma categoria, comparam-se os valores que definem essa categoria e, quando necessário, as cartas restantes chamadas kickers. M04 mostra esses desempates passo a passo.

Naipe não é uma categoria e não decide empate. Duas mãos com os mesmos valores relevantes empatam mesmo que seus naipes sejam diferentes.

## Confira

**Pergunta:** Uma sequência sempre vence um flush porque tem cartas em ordem?

**Resposta:** Não. Flush está acima de sequência na hierarquia, então o flush vence.
