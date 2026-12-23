# 01 — Pesquisa de concorrentes

Coleta de 22/12/2026. Views mudam todo dia: os números são uma foto dessa data.

## Como foi feito

| Etapa | O que há na base | Arquivo |
|---|---|---|
| Canais do YouTube | 95 canais, 3.774 Shorts (até ~48 mais recentes de cada um) | [canais.csv](dados/canais.csv) |
| Seleção | 453 vídeos: 267 acima da média do próprio canal, 176 de controle, 10 nossos | [videos-selecionados.csv](dados/videos-selecionados.csv) |
| Análise quadro a quadro | 114 vídeos abertos no navegador: duração, cortes, volume, quadros. 110 com transcrição | [videos-medidos.csv](dados/videos-medidos.csv) |

**Desempenho relativo** = views do vídeo ÷ mediana dos Shorts recentes do mesmo canal. “x30” quer dizer trinta vezes o normal daquele canal. É isso que separa um vídeo excepcional de um canal grande.

**Controle** = vídeo de desempenho normal do mesmo canal. Sem ele, qualquer característica comum pareceria segredo de sucesso.

### Limitações

- **Retenção de concorrentes não é pública.** Nada neste material afirma retenção de terceiros.
- **Views desde 24/08/2026 contam a partir do primeiro quadro** ([YouTube](https://blog.youtube/inside-youtube/engaged-views-youtube-explained/)). As nossas 200–500 views incluem quem deslizou na hora. O número que interessa é *engaged views*, só visível no Studio.
- O limite de ~48 Shorts por canal vem da página pública. Canais que postam muito ficam com janela mais curta.
- Data e duração só existem para os vídeos abertos: o YouTube limitou as consultas em lote e isso não foi contornado.
- **TikTok, Instagram e Facebook:** foi possível ver contagens públicas de alguns perfis sem login. Os vídeos não foram assistidos quadro a quadro. A engenharia reversa é toda do YouTube.
- Alguns dos maiores resultados internacionais podem ter mídia paga. O Short de ração da Cleo Abram (16,7 mi) é publicidade e ficou fora das conclusões.

## Canais de referência

### Pequenos do Brasil, os comparáveis conosco

| Canal | Inscritos | Mediana | Maior | Maior ÷ mediana |
|---|---|---|---|---|
| [Física Desdobrada](https://www.youtube.com/@FísicaDesdobrada/shorts) | 593 | 1,8 mil | 55 mil | x31 |
| [Você Sabia (vocesabiaun)](https://www.youtube.com/@vocesabiaun/shorts) | 442 | 1,3 mil | 126 mil | x97 |
| [Lioran](https://www.youtube.com/@LioranBR/shorts) | 331 | 1,2 mil | 30 mil | x25 |
| [FicouSabendo?](https://www.youtube.com/@FicouSabendo2D/shorts) | 245 | 1,8 mil | 25 mil | x14 |
| [Dentro do Corpo 3D](https://www.youtube.com/@dentrodocorpoemanimacao/shorts) | 215 | 2,9 mil | 25 mil | x9 |
| [Teoria de Papel](https://www.youtube.com/@TeoriadePapel/shorts) | 186 | 1,9 mil | 43 mil | x23 |
| [ErroNeural](https://www.youtube.com/@ErroNeural/shorts) | 97 | 1,3 mil | 68 mil | x52 |
| **[Fatonauta](https://www.youtube.com/@Fatonautta/shorts)** | **43** | **518** | **1,4 mil** | **x3** |

**Observado.** Dos 25 canais com menos de mil inscritos na base, 22 têm mediana entre 800 e 2.000. A mediana deles é **1.250**. Até um canal com 6 inscritos (Odd Origins) fica em 1,2 mil. O Fatonauta está em **518**: abaixo do piso comum, não na média.

**Observado.** Nossos dez vídeos formam dois grupos: quatro entre 1.196 e 1.432, e seis entre 126 e 594.

**Hipótese.** O YouTube dá um lote inicial de cerca de mil exibições a canais novos. Quatro vídeos nossos consumiram o lote e pararam. Seis foram cortados antes. O Studio confirma ou derruba isso (curva de views das primeiras 48 h).

**Por que isso é boa notícia.** Um canal de 97 inscritos fez 68 mil com um tardígrado. Tamanho do canal não é o teto.

### Médios e grandes do Brasil

[Ciência Todo Dia](https://www.youtube.com/@CienciaTodoDia/shorts) (mediana 946 mil) · [Você Sabia?](https://www.youtube.com/@VoceSabia/shorts) (486 mil) · [Manual do Mundo](https://www.youtube.com/@manualdomundo/shorts) (245 mil) · [palomitica](https://www.youtube.com/@palomitica/shorts) (163 mil) · [Física Flávio](https://www.youtube.com/@FisicaFlavio/shorts) (82 mil) · [Atila Iamarino](https://www.youtube.com/@atilaiamarino/shorts) (63 mil) · [Minuto da Terra](https://www.youtube.com/@minutodaterra/shorts) (62 mil) · [SpaceToday](https://www.youtube.com/@SpaceToday/shorts) (58 mil) · [Mundo Ancestral](https://www.youtube.com/@MundoAncestralBR/shorts) (49 mil) · [Arthur P_menta](https://www.youtube.com/@p_menta/shorts) (47 mil) · [Mistérios do Espaço](https://www.youtube.com/@misteriosdoespaco/shorts) (46 mil) · [Olá, Ciência!](https://www.youtube.com/@olaciencia/shorts) (42 mil) · [Fatos Desconhecidos](https://www.youtube.com/@fatosdesconhecidos/shorts) (36 mil) · [Nerdologia](https://www.youtube.com/@nerdologia/shorts) (14 mil) · [Zoomundo](https://www.youtube.com/@zoomundo/shorts) (12 mil) · [Anatomia Bélica](https://www.youtube.com/@AnatomiaBelica/shorts) (11 mil)

### Internacionais

[Zack D. Films](https://www.youtube.com/@zackdfilms/shorts) (3,7 mi) · [Vsauce](https://www.youtube.com/@Vsauce/shorts) (3,9 mi) · [Facts' Mine](https://www.youtube.com/@FactsMine/shorts) (3,5 mi, hindi) · [Veritasium](https://www.youtube.com/@veritasium/shorts) (1,7 mi) · [Kurzgesagt](https://www.youtube.com/@kurzgesagt/shorts) (1,4 mi) · [History by Mae](https://www.youtube.com/@historybymae/shorts) (1,2 mi) · [Cleo Abram](https://www.youtube.com/@CleoAbram/shorts) (1,1 mi) · [The Action Lab](https://www.youtube.com/@TheActionLab/shorts) (587 mil) · [AstroKobi](https://www.youtube.com/@AstroKobi/shorts) (470 mil) · [Be Smart](https://www.youtube.com/@besmart/shorts) (304 mil) · [SciShow](https://www.youtube.com/@SciShow/shorts) (212 mil) · [Hank Green](https://www.youtube.com/@hankschannel/shorts) (112 mil) · [Primal Space](https://www.youtube.com/@primalspace/shorts) (89 mil) · [Battle Physics](https://www.youtube.com/@BattlePhysics/shorts) (53 mil) · [UltraMinds](https://www.youtube.com/@UltraMinds-c2b/shorts) (23 mil, **hindi**: o projeto o trata como canal brasileiro)

## Vídeos relevantes e por que estão aqui

| Vídeo | Views | x canal | Por que importa |
|---|---|---|---|
| [A Terra parou de girar](https://www.youtube.com/shorts/FPzVo7iK-Sw) | 55 mil | x31 | Canal pequeno. Física virou conversa entre personagens |
| [As estrelas NÃO têm pontas](https://www.youtube.com/shorts/twNqcLLYI_w) | 53 mil | x29 | Desmente algo que todos desenham |
| [Tardígrado no espaço](https://www.youtube.com/shorts/TqLHR7KpEgI) | 68 mil | x52 | 97 inscritos. A resposta só sai na última frase |
| [E se a Terra tivesse o dobro do tamanho?](https://www.youtube.com/shorts/LQ85AWJkq68) | 43 mil | x23 | Consequência em cima de consequência |
| [Pulou num buraco que atravessa a Terra](https://www.youtube.com/shorts/WpSgkj7AWKY) | 30 mil | x25 | 61 palavras, a queda acontece na tela |
| [Napoleão não era baixinho](https://www.youtube.com/shorts/4WleHnewrc4) | 25 mil | x14 | Duas causas para o mesmo mito |
| [Você é mais radioativo que uma banana](https://www.youtube.com/shorts/d2z9sYkUZwk) | 20 mil | x11 | O fato vira contra quem assiste |
| [Raspar o número de série apaga?](https://www.youtube.com/shorts/exE8CwR3ogg) | 327 mil | x30 | O mecanismo inteiro é visível |
| [Mesa de sinuca e o Seu Zé](https://www.youtube.com/shorts/77ZMcxSHlFk) | 6,3 mi | x134 | Cada conserto cria outro problema |
| [Por que a volta parece mais curta?](https://www.youtube.com/shorts/7Sc5IeSdXMQ) | 542 mil | x12 | Sensação que todos já tiveram |
| [Pedra no rim quebrada por fora](https://www.youtube.com/shorts/plVYrw1oDjg) | 432 mil | x9 | Corte anatômico: vê-se a pedra trincar |
| [O que tem de errado com a Terra nessa foto?](https://www.youtube.com/shorts/KyMXFKE1HsQ) | 5,6 mi | x6 | Investigação em cima de uma imagem |
| [Titanic x navio de 2.400 anos](https://www.youtube.com/shorts/No2saalbgDs) | 637 mil | x10 | Contradição entre dois objetos iguais |
| [Escola ou prisão?](https://www.youtube.com/shorts/FLQJgzH9Pc8) | 552 mil | x141 | Tela dividida que prova a comparação |
| [Why Bullets Couldn't Burn a Hydrogen Airship](https://www.youtube.com/shorts/iOjSfnPil6U) | 13,7 mi | x260 | História real contada como cadeia de tentativas |
| [Fighter Jets Can't Pop a Balloon](https://www.youtube.com/shorts/2-9NgAHZVNg) | 6,7 mi | x128 | Desproporção absurda, com escalada |
| [How Spaghetti Stumped Physicists](https://www.youtube.com/shorts/fNtzwdFR1EY) | 13,9 mi | x46 | Mistério num objeto da cozinha |
| [The Apple in an Infinite Box](https://www.youtube.com/shorts/V-74ztmK2oo) | 2,1 mi | x5 | Experimento mental com objeto comum |

A lista completa, com links, está em [videos-selecionados.csv](dados/videos-selecionados.csv).

## Mesmo tema, eles e nós

É a comparação mais limpa: o assunto é o mesmo, muda o tratamento.

| Tema | Referência | Nós |
|---|---|---|
| Atirador com neve na boca | [Zack D. Films](https://www.youtube.com/shorts/5KrWsnpZfvo), 33 s, 6,3 mi (x1,7 no canal dele) | [50 s](https://www.youtube.com/shorts/kKMZ9j3t9tE), 659 views intencionais em ~9 h, ainda crescendo |
| Lagartixa no vidro | [UltraMinds](https://www.youtube.com/shorts/uAftloZ29D4), 114 s, 2,2 mi (cerca de x100) | [50 s](https://www.youtube.com/shorts/E1U9lklaxEQ), 1.196 |
| Martim-pescador e trem-bala | [UltraMinds](https://www.youtube.com/shorts/Z7aUqz03TTY), 112 s, 25,4 mi (mais de x1.000) | Roteiro escrito, sem publicação localizada no canal |

O vídeo do Zack saiu dois dias antes do nosso. No TikTok dele, esse foi o [mais visto entre os 12 vídeos recentes](https://www.tiktok.com/@zackdfilms92/video/7721386148764945677) (305 mil). **O tema era forte.** Também estava recém-ocupado.

## Outras plataformas

| Perfil | O que deu para ver | Leitura |
|---|---|---|
| [Manual do Mundo, TikTok](https://www.tiktok.com/@manualdomundo) | 15 recentes: maioria entre 2,6 e 46 mil; [borboleta e tornado](https://www.tiktok.com/@manualdomundo/video/7714798979518696725) com 10,8 mi | O mesmo vídeo fez [4,4 mi no YouTube](https://www.youtube.com/shorts/tNKShSG6ewE) |
| [Manual do Mundo, Instagram](https://www.instagram.com/manualdomundo/reels/) | 12 Reels: de 37 mil a 2,1 mi | Mesma dispersão enorme |
| [Zack D. Films, TikTok](https://www.tiktok.com/@zackdfilms92) | 12 vídeos recentes: 14 mil a 305 mil | Publica mais de uma vez por dia |
| [Zack D. Films, Facebook](https://www.facebook.com/zackdfilms/reels/) | 10 Reels: 110 mil a 3,7 mi | 15 mi de seguidores |

Dados de terceiros sobre alcance: [Favikon](https://favikon-index.com/en/profile/zack-d-films), [Head of Content](https://headofcontent.app/en/blog/top-science-creators-instagram-2026/), [CreatorDB](https://creatordb.app/creatorstats/manualdomundo/).

**Observado.** O mesmo vídeo estourou em duas plataformas com algoritmos diferentes. **Hipótese:** isso aponta para a peça (tema e narrativa), mais que para sorte de distribuição. É um caso só.

## Comparação quantitativa

Medianas dos vídeos medidos. A contagem de cortes é automática e erra em animação contínua: serve para comparar grupos, não para citar um vídeo.

| | Nós (10) | BR pequenos acima da média (17) | BR pequenos controle (8) |
|---|---|---|---|
| Duração | **50 s** | 32 s | 37 s |
| Palavras | 121 | 87 | 100 |
| Palavras por segundo | **2,4** | 3,0 | 3,0 |
| Primeiro corte | 1,9 s | 1,2 s | 1,2 s |
| Volume em relação à referência do YouTube | **−6,6 dB** | −0,6 dB | −0,4 dB |
| Convite para seguir falado no fim | **10 de 10** | 0 de 17 | 0 de 8 |

“Segue pra próxima”, dito por um controle, foi lido como convite a ver outro vídeo.

Agora a parte que evita conclusão errada. Em 65 comparações **dentro do mesmo canal** (acima da média contra controle):

| Medida | O vídeo acima da média tinha… |
|---|---|
| Duração | menos em 45 de 65 |
| Palavras por segundo | mais em 40 de 64 |
| Tempo médio de plano | menos em 33 de 65 |
| Primeiro corte mais cedo | sim em 30 de 57 |
| Volume | mais alto em 32 de 62 |

**Leitura.** Cortes, primeiro corte e volume são cara ou coroa. Ser mais curto aparece como tendência fraca (os pares se repetem dentro dos canais, então não são 65 provas independentes). **Edição mais rápida não explica por que um vídeo explode.** Ela é o piso que todos já têm e nós ainda não.

## O título pesa menos do que o projeto supõe

Teste em 3.669 Shorts de 86 canais, comparando cada vídeo com os outros do mesmo canal:

| No título (português, 1.148 Shorts) | Chance de fazer x3 ou mais, com | sem |
|---|---|---|
| Pergunta | 17,7% | 15,1% |
| “Por que…” | 13,2% | 16,5% |
| “E se…” | 20,5% | 15,8% |
| Negação | 17,1% | 15,9% |
| Número | 18,1% | 15,7% |
| Palavra em CAIXA ALTA | 21,2% | 14,1% |

As diferenças são pequenas, e com tantos testes algumas apareceriam por acaso. Em inglês e outros idiomas a caixa alta inverte o sinal (11,6% contra 16,2%). **Não há fórmula de título.** `canal/identidade.md` e a skill de tendências mandam priorizar negação, pergunta e número: a base não sustenta isso.
