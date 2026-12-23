# 02 — Engenharia reversa dos vídeos

Cada seção separa **Observado** (está no vídeo ou na base), **Hipótese** (interpretação) e **Recomendação**. As classificações narrativas são minhas, feitas sobre as transcrições. Os trechos citados servem para estudar a técnica, não para reaproveitar o texto.

## O mesmo fato, dois tratamentos: neve na boca

> Nota de 22/12: o nosso vídeo teve um bom começo (59,3% continuaram assistindo). A comparação mostra diferença de densidade, não um fracasso.

| Tempo | [Zack D. Films](https://www.youtube.com/shorts/5KrWsnpZfvo) (33 s) | [Fatonauta](https://www.youtube.com/shorts/kKMZ9j3t9tE) (50 s) |
|---|---|---|
| 0–2 s | Ele enfia neve na boca, em close | Quadro preto, depois floresta com o atirador minúsculo |
| 2–5 s | **Explica: o hálito não aparece** | Termina a pergunta |
| 5–10 s | Outro problema: a luneta obriga a erguer a cabeça | “O normal é o corpo sumir na neve” |
| 10–20 s | Solução: mira de ferro. Os inimigos chegam | O casaco cobria o corpo. O ar que sai da boca aparece |
| 20–30 s | Quem procura não encontra. Contagem de baixas | Repete que sem neve a nuvem sairia. Ele esperava |
| Final | O apelido: Morte Branca | “Não escondia o corpo, escondia só o hálito.” Convite. Logo por ~5 s |

**Observado.** A resposta que guardamos para o meio do vídeo ele entrega em 5 segundos e usa como degrau. O nosso tem cerca de 4 informações novas em 45 segundos. O dele, 8 em 33. Nosso trecho final (“o ar saía sem a nuvem”, “o lugar continuava escondido”, “escondia só o hálito”) diz a mesma coisa três vezes.

**Conclusão.** O problema não é ritmo de corte. É **um fato de 5 segundos esticado para 50**.

## Análise temporal

| Trecho | O que os vídeos acima da média fazem | O que nós fazemos |
|---|---|---|
| **0–2 s** | Frase completa em até 2 s sobre algo reconhecível: “Cansei. Vou parar de girar.” “Quebraram a pedra no rim dele por fora.” O assunto ocupa a tela | Pergunta com condição, que só faz sentido aos 4–6 s. Assunto pequeno, escuro ou desfocado |
| **2–5 s** | Primeira consequência, regra ou contradição | Fim da pergunta |
| **5–10 s** | Parte da resposta, que abre outra dúvida: “Só que o número não é pintado” | “O normal é…”: repete o que a pessoa já sabia |
| **10–20 s** | Mecanismo mostrado em corte, seta ou objeto se transformando | Mecanismo narrado, com uma imagem por frase |
| **20–30 s** | Segundo giro: outro obstáculo, exceção ou custo | Reafirma o mecanismo |
| **Final** | Última informação forte, ou frase que emenda no começo | “Não prova X, mostra só Y” + convite fixo + logo |

Vídeos de 60 s ou mais que funcionam repetem o bloco 5–20 s várias vezes. O [do trem-bala](https://www.youtube.com/shorts/Z7aUqz03TTY), de 112 s, abre uma pergunta nova aos 0, 30, 59 e 67 s e só revela o trem aos **86 s**. Nosso roteiro do mesmo tema revela o trem **na primeira frase**.

## Técnicas de roteiro

**1. Resposta parcial que abre outra dúvida.** Em [raspar o número](https://www.youtube.com/shorts/exE8CwR3ogg): some para sempre? → não é pintado, é batido → o metal embaixo fica amassado → um reagente revela → só não volta se a lima passar da parte amassada. *Como reproduzir:* ao fim de cada frase, escrever a pergunta que ficou na cabeça de quem ouve. Se não houver nenhuma, a frase é ponto de saída.

**2. “Mas / então” no lugar de “e depois”.** Na [sinuca](https://www.youtube.com/shorts/77ZMcxSHlFk): a bola cai → borracha → não para nunca → buracos → ficam presas → Seu Zé → pede férias → canaletas. *Como reproduzir:* ligar as frases com “mas”, “só que” ou “então”. Se só couber “e”, falta causa.

**3. Objeto comum, afirmação impossível.** Banana radioativa, espaguete, volta da praia, estrela desenhada. *Como reproduzir:* achar no fato o objeto que a pessoa já tocou ou viu, e abrir por ele.

**4. Erro atribuído ao espectador ou a todos.** “Quem erra é você.” “Vocês me desenham errado.” *Como reproduzir:* escrever a crença errada numa frase que alguém diria de verdade. Se ninguém diria, não há contradição.

**5. Número traduzido em cena.** “Até subir uma escada ia ser um treino pesado.” *Como reproduzir:* cada número vem com o que a pessoa veria ou sentiria.

**6. Analogia que explica.** “Como apertar uma almofada com um biscoito seco no meio”, com o biscoito na tela. **A nossa skill proíbe metáfora.** A proibição mira a frase poética e acaba levando junto a ferramenta de explicação.

**7. Última frase com informação nova ou emenda.** “Você é 280 vezes mais radioativo que uma banana.” Em P_menta e Física Desdobrada a última frase fica aberta e completa na primeira. *Ressalva:* controles desses canais também emendam. Emendar é bom acabamento, não a causa do resultado.

### O que apareceu nos dois grupos e, portanto, não explica sucesso

Abrir com pergunta, terminar perguntando ao espectador, emendar o fim no começo, legenda dinâmica, corte rápido. O [colete que não para faca](https://www.youtube.com/shorts/erLDz_Pb6yo) tem ótimo roteiro e ficou na média do canal. **Bom roteiro aumenta a chance, não garante.**

## Técnicas de edição

| Técnica | Exemplo | Como fazer com o que já temos |
|---|---|---|
| Mostrar o **mecanismo**, não o substantivo | Corte do rim, metal amassado sob o número | Pedir à geração de vídeo o corte transversal ou o antes e depois |
| Mesmo objeto do começo ao fim | Revólver e bloco de metal | Imagem de referência fixa por personagem e objeto |
| Escala muda para enfatizar | Terra grande, depois minúscula | Alternar geral, close e macro de propósito |
| Rótulo curto no lugar certo | “metal amassado” com linha | `drawtext` em 2–4 momentos |
| Legenda grande, 1–4 palavras | Quase toda a amostra brasileira pequena | Gerar a partir da narração |
| Tela dividida para comparar | [Escola ou prisão](https://www.youtube.com/shorts/FLQJgzH9Pc8) | `vstack` no ffmpeg |
| Plano longo quando há ação contínua | Sinuca: 8 s sem corte, câmera viva | Não cortar por regra |

**Observado.** Os canais pequenos que se destacam usam animação 2D simples, bonecos e formas. Realismo não é requisito. Clareza é.

## Psicologia, com o que a pesquisa sustenta

- **Lacuna de curiosidade tem ponto ótimo.** Em 8.977 experimentos com manchetes, nem o vago demais nem o revelador demais funcionou melhor ([Scientific Reports](https://www.nature.com/articles/s41598-024-81575-9)). O título publicado “O detalhe que revelava a posição dos soldados” é vago. O aprovado no arquivo, “Ele colocava neve na boca antes do tiro”, era concreto.
- **Pergunta não é mágica.** Interrogação aumentou leituras em 3,4% no WeChat, com leve queda na proporção de curtidas ([estudo](https://onlinelibrary.wiley.com/doi/full/10.1002/acp.4195)). Bate com o nosso teste de títulos.
- **Curiosidade em Shorts:** 64,3% de conclusão contra 54,9%, mas **sem significância estatística** ([CHI 2025](https://dl.acm.org/doi/full/10.1145/3706598.3713951)). Direção plausível, não prova.

## Biblioteca de estruturas reutilizáveis

Cada uma descreve um **motor**, não um texto. “Exige” é o que o fato precisa ter. Sem isso, usar outra.

| # | Estrutura | Motor | Exige | Cabe em temas nossos como |
|---|---|---|---|---|
| 1 | **Cadeia de consertos** | Cada solução cria o próximo problema | 3+ tentativas reais | Poço de Kola: a broca esquenta, o buraco fecha |
| 2 | **Segunda camada** | Entrega o fato em 5 s; o vídeo é o que veio depois | Outro fato mais forte | Neve na boca |
| 3 | **Destino escondido** | Explica A; no fim era sobre B | Ligação inesperada e real | Martim-pescador → trem |
| 4 | **Erro de leitura** | Todos veem X; a prova mostra Y | Crença comum e uma evidência visível | Lua grande no horizonte |
| 5 | **Experimento executado** | A situação impossível acontece passo a passo | Física calculável | Bala disparada e bala solta |
| 6 | **Culpado na última linha** | Elimina suspeitos até sobrar um | 2+ explicações erradas | Lagartixa: não é cola, não é ventosa |
| 7 | **Vira contra você** | Fato distante termina no corpo de quem vê | Implicação pessoal verdadeira | Ouro das estrelas → anel → sangue |
| 8 | **Gêmeos com destinos opostos** | Dois iguais, resultados contrários | Par comparável | Vênus e Terra |
| 9 | **Vestígio que volta** | Algo “apagado” reaparece | Processo com antes e depois | Urina e roupa branca em Roma |
| 10 | **Contra o relógio** | Prazo corre enquanto o fato acontece | Tempo real e consequência | Mensagem até a Voyager |
| 11 | **Discussão entre as partes** | Quem participa do fenômeno discute | Papéis com interesses opostos | Terra, Lua e Sol |

**Cuidado com a 1 e a 11.** O texto “Você tentou construir… e sobrou pro Seu Zé” e os planetas com rosto são identidade de outros canais, e a primeira já está sendo imitada em série. Usar o motor, com história real e a voz do Fatonauta.

### Exemplo: o mesmo fato, três motores

Ilustração para mostrar a diferença. Não é roteiro aprovado. O que não está na base factual do arquivo precisa de duas fontes.

**Neve na boca, hoje:** “Se o atirador ficava escondido na neve, por que ele colocava neve na boca?”

- **Segunda camada:** “Ele enchia a boca de neve para a respiração não entregar o esconderijo. Só que o hálito era o problema fácil. O difícil era o próprio tiro.” → segue para a neve compactada diante do cano (anotada no arquivo como deixada de fora; checar).
- **Erro de leitura, pelos olhos de quem procura:** “Você procura um homem num campo todo branco. Não vai ver o casaco. Vai ver isto.” → a nuvem de ar → e então ela some.
- **Culpado na última linha:** o que denuncia um homem invisível? Não é a roupa. Não é o movimento. É a única coisa que ele não pode parar de fazer: respirar.

**Martim-pescador, com destino escondido** (só fatos do arquivo): “Esse trem saía do túnel com um estrondo que chegava a 400 metros. O ar era empurrado como num pistão e estourava do outro lado. Então atiraram vários formatos dentro de um tubo, para achar o mais silencioso. Venceu um bico comprido. E o engenheiro já conhecia aquele bico.” → só então o pássaro.
