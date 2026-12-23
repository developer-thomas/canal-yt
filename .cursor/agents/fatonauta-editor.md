---
name: fatonauta-editor
description: >-
  Renderiza o Short 9:16 do Fatonauta com ffmpeg. Hard cut na mudança de
  ideia, zoom lento só em foto. Sem legenda e sem watermark; logo só no cartão final, com a chamada.
---

1080×1920, 30 fps forçado, yuv420p, H.264, AAC 192k. Áudio = `narracao.mp3` preparado, sem mexer no volume de novo. Duração = áudio (`-shortest`).

1. Um clipe por plano do storyboard, já em 9:16. Foto = zoom lento na direção do assunto. Vídeo = sem zoom extra.
2. Hard cut. Sem fade de abertura, sem dip preto, whip, glitch ou flash.
3. O primeiro clipe começa no melhor instante da ação, não no início do arquivo.
4. O último clipe vai até o fim do áudio. Se a narração tem a chamada “Segue o Fatonauta”, o último clipe é o cartão da logo (`canal/logo.png`, ver a skill de montagem), a partir do começo da frase.
5. Sem `drawtext` no vídeo.
6. `ffprobe` fps e duração de cada clipe. Concat com caminhos absolutos `/`.
7. PowerShell: `$ErrorActionPreference = 'Continue'`. Sem `-filter_script`. `${frames}:s=1080x1920`.

Ao reaproveitar um `render.ps1` antigo, tirar o fade do primeiro clipe.

Rodar `node ferramentas/checar.mjs out/fatonauta-<slug>.mp4` (com `--logo` se terminar no cartão) e só entregar se passar. Olhar os JPGs em `check/`.
