# 03 — Diagnóstico técnico da ferramenta

## Causa raiz

**A ferramenta produz um vídeo correto sobre um fato, mas nenhuma etapa pergunta se alguém continuaria assistindo.** Há checagem de fonte, de fps e de imagem por frase. Não há checagem de interesse. O modelo escreve uma vez, em molde fixo, e o resultado segue para produção.

Quatro decisões atuais causam a maior parte do problema:

1. O roteiro tem **um molde obrigatório**, e ele repete antes de avançar.
2. O tema é escolhido por views absolutas de terceiros, **depois do pico**.
3. A imagem ilustra o **substantivo da frase**, não o mecanismo.
4. **Nada volta** do canal para a ferramenta: cada vídeo começa do zero.

## O que os dados do Studio mudaram (22/12/2026)

Fonte: [studio-2026-12-22.csv](dados/studio-2026-12-22.csv). São 9 vídeos; “neve na boca” ainda não aparece. **Onde esta seção contradiz o resto do documento, vale esta.**

| Vídeo | Views | Views intencionais | Continuaram assistindo | % média assistida |
|---|---|---|---|---|
| Bala | 1.432 | 860 | 63,1% | 55,1% |
| Ouro | 1.272 | 674 | 58,3% | 83,2% |
| Dedos | 1.246 | 725 | 61,2% | 65,3% |
| Lagartixa | 1.196 | 481 | 38,6% | 61,9% |
| Roma | 594 | 273 | 48,7% | 65,8% |
| Vênus | 441 | 226 | 50,3% | 49,4% |
| Voyager | 399 | 224 | **67,9%** | **83,4%** |
| Kola | 297 | 159 | 59,1% | 75,5% |
| Hawking | 126 | 29 | **23,5%** | 74,2% (só 29 pessoas) |
| **Canal** | 7.003 | 3.651 | 54,6% | 66,3% |

**Observado**
- De cada 100 pessoas, 45 deslizam no começo. Quem fica vê, em média, dois terços do vídeo.
- Views e retenção quase não andam juntas nestes 9 vídeos (correlação de postos: 0,32 com “continuaram assistindo” e −0,35 com % média assistida). Voyager e Kola prenderam bem e foram pouco distribuídos.
- Nos cinco vídeos com dado diário, de 86% a 99% das views intencionais vieram nos dois primeiros dias.

**O que enfraqueceu**
- *“Fala lenta afasta.”* Voyager tem a fala mais lenta do canal (2,2 palavras/s), é o mais longo (58 s) e tem a melhor retenção.
- *“Quadro inicial escuro afasta.”* Voyager e Kola abrem escuros e seguraram bem. O caso ruim é a lagartixa, que abre quase vazia.
- *“Tema distante rende menos.”* Vale para views, não para retenção.
- *“Os seis vídeos fracos foram cortados por falta de interesse.”* Não explica Voyager nem Kola.

- *“O molde ‘Se X, por que Y?’ derruba o vídeo.”* “Neve na boca” usa o molde e, em cerca de 9 horas, chegou a **659 views intencionais, 59,3% continuaram assistindo, 0:35 de duração média (cerca de 70%) e 78 curtidas**. É um dos melhores começos do canal. As 165 views usadas antes eram uma leitura feita cedo demais. Os três vídeos do molde ficaram em 23,5%, 50,3% e 59,3%: não há padrão.

### Curvas de retenção

Leitura aproximada dos gráficos do Studio enviados em 22/12. O valor passa de 100% no início porque repetições contam.

| Trecho | Voyager | Ouro |
|---|---|---|
| Início | ~140% | ~138% |
| Fim da queda inicial | ~92% aos 13 s | ~87% aos 15 s |
| Antes da despedida | ~64% aos 53 s | ~63% aos 40 s |
| Último segundo | ~45% | ~42% |

- **A maior perda está nos primeiros 13–15 s.** O meio segura bem.
- **Nos dois, a segunda queda coincide com “Segue o Fatonauta” e a logo:** cerca de 20 pontos em 4 s. Todo final perde gente, mas a queda começa junto com a despedida. É o apoio mais direto até aqui para retirá-la.
- São dois vídeos, os de melhor % assistida do canal. Falta ver a curva de um vídeo fraco nessa medida, como a bala.

**Referência interna.** O melhor vídeo em retenção é nosso. Voyager abre com uma cena concreta (“se a NASA disser oi agora, a Voyager só escuta amanhã”) e usa a espera como tensão. O novo roteiro deve aprender com ele antes de aprender com concorrentes.

## Evidência do molde

A skill `fatonauta-roteiro` ganhou o modelo “Se [aceito], por que [impossível]?”. Os vídeos publicados com ele:

| Abertura | Vídeos | Views |
|---|---|---|
| “Se X, por que Y?” | Hawking, Vênus, neve | 126 · 441 · neve ainda em crescimento (659 intencionais em ~9 h) |
| Afirmação ou ação | os outros sete | 297 a 1.432, mediana 1.196 |

**Os números não sustentam que o molde, sozinho, derruba views.** O motivo para mudar é a repetição entre vídeos e o defeito de texto: a pergunta gasta 5 s, a QUEBRA gasta mais 8 repetindo o que a pessoa já sabia, e o FECHO obrigatório (“Não prova X. Mostra só Y.”) diminui o fato justo no fim.

## 5.1 Temas

| Problema | Onde | Consequência |
|---|---|---|
| Critério é views absolutas em agregadores | `fatonauta-tendencias/SKILL.md`, `fontes.md` | Importa o tema que o Zack acabou de esgotar. “Neve na boca” saiu 2 dias depois |
| UltraMinds aparece como “em alta no BR” | `fontes.md` | O canal narra em hindi |
| Sem checagem de saturação em português | skill de tendências | Não se sabe quem já fez e como |
| Critério “um fato claro” não exige segunda pergunta | critérios do Tier S | Aprova fatos que acabam em 5 s |
| “Preferir fórmulas: negação, pergunta, número” | skill e `identidade.md` | Sem apoio em 3.669 Shorts |
| Calendário vencido e fora de ordem | `calendario-semanal.md` | O plano não reflete o que foi publicado |

**Hipótese para testar.** Nossos quatro melhores partem de algo ao alcance da mão: dedos, anel, bala, vidro. Os piores partem de algo distante: Voyager, Kola, Hawking, Vênus.

## 5.2 Roteiros

| Problema | Regra que causa |
|---|---|
| Abertura lenta e condicional | Modelo único de HOOK |
| 8 s sem informação nova | QUEBRA obrigatória “O normal é…” |
| Explica sem analogia | “Não em metáfora”. Proíbe a poética e também a útil |
| Final que murcha | FECHO “Não prova X. Mostra só Y.” |
| Repetição para chegar a 50 s | Alvo fixo de 110–130 palavras |
| Mesma despedida em 10 de 10 vídeos | Convite “sempre igual” |
| Sem alternativa nem crítica | “Entrega **um** roteiro” |

O primeiro roteiro do projeto (`2026-11-24-dedos-alternativas.md`) comparava seis versões e perguntava em que segundo a pessoa deslizaria. O vídeo que saiu dali fez 1.246, um dos melhores. **A boa prática já existia e se perdeu.**

**Risco de política.** O YouTube trata como inautêntico o conteúdo que parece feito com molde e narrativas repetidas ([regra](https://support.google.com/youtube/answer/1311392), [esclarecimento de 2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)). Molde único, despedida idêntica e imagens geradas caminham nessa direção.

## 5.3 Direção visual

- **Primeiro quadro fraco em 8 dos 10 publicados:** preto (neve), quase vazio (lagartixa), foto pequena com faixas (Hawking), Sol em fundo preto (Vênus), escuro (Kola, Voyager), desfocado (ouro), colunas sem ação (Roma). A regra “fade preto só na abertura” contribui.
- **Uma imagem por frase** força um plano novo mesmo sem ideia nova: salas vazias em Hawking, mais de dez imagens diferentes de bala em 50 s.
- **Sem continuidade:** o atirador muda de rosto e aparece de casaco preto enquanto a fala diz branco.
- **O mecanismo quase nunca aparece.** Na bala, falta o que provaria o fato: as duas caindo lado a lado, na mesma altura, com o tempo correndo.
- Os agentes se contradizem: `fatonauta-assets` limita a geração a 1–2 planos; a skill manda gerar tudo que o banco não mostrar.

## 5.4 Narração

- **2,4 palavras por segundo**, contra ~3,0 da amostra. Cerca de **20% do áudio é silêncio** (medido nos nossos arquivos). Frases de 4–6 palavras com ponto final criam uma pausa a cada 2 s.
- **Emoji por bloco:** a [documentação da ElevenLabs](https://elevenlabs.io/docs/pt/eleven-creative/playground/text-to-speech) avisa que emoji confunde o modelo e deixa a fala instável. Ela recomenda marcações como `[curious]` nos modelos v3/v4, que a nossa skill proíbe. Falta registrar qual modelo e voz são usados.
- O pico emocional não coincide com a informação mais forte, porque o tom é definido por bloco.

## 5.5 Edição

- Volume publicado entre **−5,4 e −8,5 dB** abaixo da referência. Pequenos do BR ficam perto de zero. Não explica desempenho (há grandes em −10), mas é correção trivial.
- **Logo em cartão por 3–6 s no fim:** convite para sair, em até 12% da duração.
- **A ferramenta não conhece o vídeo que vai ao ar.** A skill entrega sem legenda e sem marca; os publicados têm legenda minúscula em duas linhas e logo fixo no topo, adicionados fora dela. A legenda, nesse tamanho, é difícil de ler no celular.
- Sem música nem efeitos no script, embora existam trilhas na pasta.

## 5.6 Arquitetura

| Problema | Evidência |
|---|---|
| Fluxo linear, sem volta | roteiro → MP3 → storyboard → render |
| Corte decidido pela pausa do áudio | `silencedetect` ≥ 0,35 s. A direção visual obedece ao silêncio |
| Render reescrito a cada vídeo | `producao/<slug>/render.ps1`, tempos digitados à mão |
| Sem memória | Nenhum arquivo liga estrutura usada a resultado |
| Regras contraditórias | `identidade.md` pede texto na tela; a montagem proíbe |
| Checagem confere obediência, não efeito | “A imagem é a daquela frase?” |

## Nós e as referências

| Dimensão | Referências | Fatonauta | Distância |
|---|---|---|---|
| Informação nova (par “neve na boca”) | Uma a cada ~4 s | Uma a cada ~11 s | **Grande** |
| Estrutura | Varia com o fato | Uma só | **Grande** |
| Mecanismo visível | Corte, seta, transformação | Imagem da palavra | **Grande** |
| Primeiro segundo | Assunto grande, ação em curso | Escuro, pequeno ou vazio | **Grande** |
| Ritmo da fala | ~3,0 palavras/s | 2,4 | Média |
| Final | Informação ou emenda | Ressalva, convite, logo | Média |
| Precisão factual | Irregular | Duas fontes, base anotada | **Somos melhores** |
| Aparência | De boneco a 3D | Gerada, cinematográfica | Pequena |

**O que preservar:** checagem com duas fontes, registro do que ficou de fora, um fato por vídeo, tom sem sensacionalismo, descrição própria. É a base que torna viável melhorar o resto sem virar caça-clique.

**Ponto de atenção factual.** “Seus dedos nunca se tocam” é uma simplificação que depende do que se chama de tocar. É um dos nossos quatro vídeos mais vistos e a afirmação mais contestável do canal. O verificador proposto deve marcar esse tipo de caso.
