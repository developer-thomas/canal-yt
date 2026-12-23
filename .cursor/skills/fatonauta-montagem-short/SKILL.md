---
name: fatonauta-montagem-short
description: >-
  Monta um YouTube Short 9:16 do Fatonauta a partir de um roteiro aprovado ou
  de um MP3 de narração. Gera a narração no ElevenLabs quando não há MP3.
  Use quando o usuário enviar um áudio, pedir para montar, editar ou gerar o
  vídeo do Short, gerar a narração, ou mencionar montagem do Fatonauta. Cada ideia
  ganha uma imagem ou clipe real, sem legenda e sem marca d'água; a logo só aparece no final, com a chamada.
---

# Montagem de Short — Fatonauta

Entrada: o **MP3 que o usuário enviar**, ou um **roteiro aprovado** (a narração é gerada no passo abaixo).
O roteiro (`canal/videos/<slug>/roteiro.md`, ou `canal/roteiros/` nos antigos) só alinha o sentido. O tempo sai do áudio.

Saída: `producao/AAAA-MM-DD-slug/out/fatonauta-<slug>.mp4`
1080×1920 · 30 fps · duração = duração do áudio preparado.
Na mesma pasta, a thumb: `fatonauta-<slug>-thumb.jpg`.

## Narração, quando não veio MP3

1. `node ferramentas/narrar.mjs gerar canal/videos/<slug>/roteiro.md` gera 2 tomadas em `narracoes/<slug>/`. Só roda com `Status: aprovado` e **gasta créditos**.
2. Entregar os dois arquivos e **esperar o usuário escolher**. Não montar antes.
3. Não gerar de novo sem o usuário pedir.

Sem voz escolhida (`canal/narracao.json`): `node ferramentas/narrar.mjs conta` e depois `usar <id>`, confirmando a voz com o usuário. A chave fica no `.env`; nunca abrir, mostrar nem copiar.

## Pipeline

1. Copiar o MP3 (enviado ou a tomada escolhida) para `producao/<slug>/narracao-original.mp3`.
2. Preparar o áudio:
   `node ferramentas/preparar-audio.mjs producao/<slug>/narracao-original.mp3 producao/<slug>/narracao.mp3`
   Encurta pausas acima de 0,6 s e nivela o volume em −14 LUFS. A pausa antes da virada pode ficar inteira: `--manter <segundo>`.3. Storyboard sobre o `narracao.mp3` **preparado**. Nunca sobre o original: os tempos mudam.
4. Buscar ou gerar uma imagem por ideia.
5. Montar.
6. Música de fundo e thumb (seções abaixo).
7. `node ferramentas/checar.mjs producao/<slug>/out/fatonauta-<slug>.mp4` (com `--logo` se terminar no cartão). Reprovou, corrigir e exportar de novo.

YouTube entra só como referência de edição, nunca como fonte de arquivo.

## Primeiros segundos

- **Quadro zero já é imagem do fato**: assunto grande, claro, em ação. Sem fade, sem tela preta, sem paisagem de apresentação.
- Se o melhor momento do clipe começa aos 2 s, cortar o clipe para começar nele.
- A **imagem que prova** o fato aparece nos primeiros 10 s, a não ser que a estrutura guarde a revelação. Ela volta na virada.
- Os primeiros 15 s são onde o canal mais perde gente. É ali que vão os melhores planos.

## Corte

- Trocar de plano quando **muda a ideia**, não a cada silêncio. Uma frase com duas ações pode ter dois planos. Duas frases sobre a mesma ação contínua podem ter um só.
- Hard cut. Sem dip preto, whip, glitch, RGB, star wipe, zoom-punch, flash.
- Zoom lento só em foto parada, na direção do assunto.
- Cada plano faz uma coisa: **reconhecer** (do que se trata), **provar** (o mecanismo acontecendo), **ampliar** (escala, contexto) ou **reagir** (consequência). Dois seguidos com a mesma função pedem revisão.
- Mostrar o que acontece, não o substantivo. “A pedra fecha o buraco” é a parede avançando, não a foto do poço.

## Final

- O último plano é a informação mais forte, ou combina com o primeiro quando a fala emenda. - **Com a chamada “Segue o Fatonauta”:** quando a frase começa, entra o cartão da logo (fundo `0x050508`, `canal/logo.png` com 520 px no centro, fade de 0,35 s na entrada e na saída) e fica até o fim do áudio. Conferir com `checar.mjs <mp4> --logo`.
- **Sem a chamada:** sem cartão, tela preta ou fade.
- O vídeo acaba até 1 s depois da última palavra.

## Fontes

Para cada plano, buscar **vídeo** real antes de foto, em pelo menos três famílias. Anotar no storyboard a URL e a licença. Plano gerado registra o que foi buscado e o que não apareceu.

| Família | Onde |
|---------|------|
| Arquivo do assunto | NASA Image and Video Library, NASA SVS, ESA Multimedia, ESO, NOAA, USGS |
| Vídeo livre | Pexels, Pixabay, Mixkit, Coverr |
| Foto e acervo | Wikimedia Commons, Internet Archive (domínio público), Library of Congress, Smithsonian Open Access, Wellcome Collection, Flickr The Commons, Unsplash |

Licença: domínio público, CC0 ou estoque que o YouTube pode usar sem marca d'água. CC BY só se o crédito couber na descrição, nunca na tela. Sem watermark de banco.

**Gerar** todo plano que o acervo não mostrar, sem limite de quantidade. O plano gerado é o gesto daquela frase, não uma paisagem genérica. Mesma pessoa ou objeto em vários planos: usar a mesma imagem de referência, com rosto, roupa e luz iguais.

Foto com zoom lento só quando a foto já é a coisa dita.

## Tela

- Sem legenda, cartão de texto ou watermark. Logo só no cartão final. A legenda é do usuário, por fora.
- Todo clipe em 30 fps antes do concat. Caminhos do concat em absoluto com `/`.
- FFmpeg 9: `-vf` / `-filter_complex` inline. No PowerShell, `${var}` antes de `:`.

## Música de fundo

1. `node ferramentas/manus.mjs musica canal/videos/<slug>/roteiro.md --segundos <duração>` salva em `producao/<slug>/musica/`.
2. `node ferramentas/musicar.mjs <video.mp4> <musica.mp3>` mistura 18 dB abaixo da voz e guarda o `-sem-musica.mp4`. Mais baixa ou mais alta: `--abaixo 22` ou `--abaixo 14`. Renderizou de novo, apagar o `-sem-musica.mp4` antigo antes de misturar.

## Thumb

Sai junto com o MP4. 1080×1920. `node ferramentas/manus.mjs thumb canal/videos/<slug>/roteiro.md` salva em `producao/<slug>/out/`.

O Manus é o plano grátis: 300 créditos por dia, 1.500 por mês (música ~25, thumb ~20). Saldo em `manus.mjs conta`. Sem saldo, avisar o usuário. A chave fica no `.env`.

- O roteiro define a capa: `**Capa (texto):**` (2 a 4 palavras, com verbo, sem entregar a resposta) e `**Capa (cena):**` (um assunto enorme, no instante mais estranho, sem mostrar nada que a fala desmente). O `manus.mjs` manda as duas ao Manus junto com as regras de composição.
- Olhar a imagem antes de entregar: texto completo, assunto reconhecível em miniatura, nada errado. Se precisar corrigir, `--nota "..."`.
- A imagem é o fato, com contraste forte. Não um frame qualquer e não a logo.
- Texto longe da borda de baixo, onde o app cobre.
- Sem marca d'água. Sem grau, data ou afirmação que o roteiro não diz.
- O vídeo continua sem texto. A thumb é o único lugar com letras.

## Entrega

1. O `checar.mjs` passou. AVISO foi olhado, não ignorado.
2. JPG do quadro zero, dos 2 s, do meio de 4 planos e do último: a imagem é a daquela ideia.
3. Sem som, dá para entender o que acontece nos primeiros 10 s?
4. Preencher `edicao` e `duracao_s` em `canal/videos/<slug>/ficha.json`.
5. Se houver cena realista gerada ou pessoa real recriada, lembrar o usuário de marcar **conteúdo alterado** ao publicar.
