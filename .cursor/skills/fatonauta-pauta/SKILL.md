---
name: fatonauta-pauta
description: >-
  Passa um assunto do Fatonauta pela ficha antes de virar roteiro: o fato
  aguenta o vídeo, tem segunda pergunta, tem imagem que prova, já foi feito em
  português? Aprova ou devolve para a lista com o motivo. Use quando o usuário
  sugerir um tema, perguntar se um assunto presta, pedir pauta ou ficha, antes
  de todo roteiro, ou mencionar fatonauta-pauta.
---

# Fatonauta — Ficha de assunto

É mais barato descobrir aqui que o fato acaba em 5 segundos do que no vídeo pronto.

## Passos

A pesquisa é feita no chat principal. Agente auxiliar não consegue acessar a internet neste projeto.

1. Ler `canal/metricas.csv` e os últimos 5 vídeos em `canal/videos/` e `canal/roteiros/`, para não repetir assunto nem ângulo.
2. Pesquisar o fato em **2 fontes independentes** (artigo, agência, universidade, museu, enciclopédia de referência). Duas páginas que copiam a mesma origem contam como uma.
3. Buscar no YouTube quem já fez em português. Anotar canal, data e **o que ficou de fora**.
4. Preencher a ficha.
5. Dar o veredito.

## Ficha

Salvar em `canal/pautas/<slug>.md`. Quando o tema for para o roteiro, ela é copiada para `canal/videos/AAAA-MM-DD-slug/pauta.md` (data prevista de publicação).

```markdown
# Pauta — [assunto]

**Veredito:** aprovado | volta para a lista | trocar o recorte
**Motivo:** …

| Campo | Resposta |
|---|---|
| Fato em uma frase | |
| Crença comum | uma frase que alguém diria de verdade |
| Objeto ao alcance | o que a pessoa já viu, tocou ou sentiu |
| Segunda pergunta | o que se quer saber depois da resposta, e a resposta dela |
| Terceira pergunta | idem |
| Plano-prova | o quadro que convence sem som |
| Informação mais forte | tem de ser sobre o mesmo assunto do “fato em uma frase”; e se vai para o começo ou para o fim |
| Já feito em português | quem, quando, o que faltou |
| Sinal relativo | quantas vezes a mediana do canal de origem, ou “sem medida” |
| Estruturas que cabem | 2 ou mais de `canal/estruturas.md`, conferindo o “Exige” |

## Base factual
Cada afirmação que pode ir para a fala, com as 2 fontes: nome, link e o **trecho** que diz aquilo. O verificador trabalha com esses trechos.

## Contestado ou frágil
O que as fontes divergem, e o que fica fora da fala.
```

## Veredito

**Aprovado** só com tudo isto:

- 2 fontes para o fato principal;
- segunda **e** terceira pergunta, cada uma com resposta que tem fonte;
- plano-prova que dá para filmar, achar ou gerar;
- pelo menos 2 estruturas que cabem.

**Trocar o recorte** quando o fato é bom mas o ângulo acaba rápido. Dizer qual recorte novo.

**Volta para a lista** quando falta segunda pergunta, prova ou fonte. O motivo é específico: “a resposta é ‘por causa do ferro’ e não sobra pergunta”, não “tema fraco”.

Crença comum ou objeto ao alcance fracos não reprovam sozinhos. Os dois fracos juntos, sim.

Tema já muito feito em português só passa com um ângulo que os outros deixaram de fora.

## Cuidados

- Views absolutas não provam que o tema é bom: canal grande tem views em tudo. Comparar o vídeo com a mediana do próprio canal.
- Não inventar métrica. Sem dado, escrever “sem medida”.
- História com pessoa real: nome, data e feito conferidos nas duas fontes.
- Uma pergunta que você inventou só para preencher o campo não conta. Teste: alguém faria essa pergunta numa conversa?
- Dois fatos ligados não são um fato. Se o segundo precisa de um “e além disso” (a noite que some **e** a energia dos painéis), ele é outro vídeo.
