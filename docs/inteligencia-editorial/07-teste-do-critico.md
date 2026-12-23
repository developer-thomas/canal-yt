# 07 — Teste do crítico

Feito em 22/12/2026. Pergunta: até onde dá para confiar no agent que critica os roteiros?

**Resposta curta:** ele acha defeito de texto. Ele **não** sabe qual vídeo vai ter mais views. Por isso não dá nota, não aprova e não escolhe.

## Teste 1: adivinhar qual vídeo foi melhor

**Como foi feito.** 52 pares de Shorts, cada par do mesmo canal, de 27 canais. O crítico leu só as falas, sem views nem título, e disse qual teria ido melhor. Cada par foi julgado duas vezes, com a ordem trocada.

| Medida | Resultado |
|---|---|
| Certos / errados / empates | 20 / 26 / 6 |
| Acerto, contando cada canal uma vez | 44,4% (margem de 31% a 58%) |
| Em português | 45,0% |
| Em inglês | 42,9% |
| Só vídeos com 10 vezes ou mais o normal do canal | 35,2% (margem de 19% a 52%) |
| Julgando só o começo da fala | 40,7% |
| Regra boba “o mais curto ganha” | 48,1% |
| Mesmo vencedor nas duas ordens | 46 de 52 (88%) |

A meta era passar de 60%. Não passou, e o resultado não se distingue de cara ou coroa. Ele é constante nas escolhas, mas constância não é acerto.

Dados: [teste-critico-2026-12-22.csv](dados/teste-critico-2026-12-22.csv)

**Limites.** Só texto: sem imagem, voz, título ou força do tema. Legendas automáticas, com erros. Em muitos canais havia um único vídeo comum para comparar.

## Teste 2: achar defeito plantado

**Como foi feito.** Um defeito foi posto de propósito em cada um de 5 textos. O crítico não sabia que era teste.

| Texto | Defeito plantado | Achou? | Apontou como ponto de saída? |
|---|---|---|---|
| Neve na boca | Duas frases repetindo o que já foi dito | Sim | Sim, a segunda delas |
| Kola | Resposta entregue na primeira frase | Sim | Não; marcou onde a resposta se repete |
| Vênus | Resumo e ressalva depois do final | Sim | Sim |
| Estrelas sem pontas (concorrente) | Duas frases de enrolação no começo | Sim | Sim |
| Volta da praia (concorrente) | Definição óbvia | Sim | Sim |

**5 de 5.** A meta era 4 de 5.

**Limites.** São só 5 casos, com defeitos bem visíveis e de tipos que estão nas instruções dele. Nos textos dos concorrentes ele também reclamou de trechos originais, alguns deles piadas que funcionam no vídeo. A lista é para ser avaliada, não obedecida.

## Uso nos três roteiros refeitos

Na primeira leitura, o ponto de saída caiu no meio do texto nos três. Depois de uma correção, caiu na última frase em neve e Vênus, e na penúltima em Kola. Isso mostra que os defeitos apontados foram resolvidos, **não** que a retenção vai subir. O mesmo tipo de agent apontou e conferiu.

O verificador foi mais decisivo: achou dois erros de ordem dos fatos em Kola e uma frase falsa em Vênus.

## O que ficou decidido

1. O crítico aponta a frase de saída e os defeitos, com ordem de correção.
2. No máximo duas rodadas.
3. Quem escolhe o roteiro é o usuário.
4. Previsão de desempenho, só com os nossos dados do Studio. Repetir o teste 1 quando houver 28 vídeos do sistema novo.
