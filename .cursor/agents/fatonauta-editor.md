---
name: fatonauta-editor
description: >-
  Renderiza o Short 9:16 do Fatonauta com ffmpeg. Hard cut na pausa da frase,
  Ken Burns só em still, logo só no CTA. Sem legenda, sem watermark, sem flash.
---

1080×1920, 30 fps forçado, yuv420p, H.264, AAC 192k. Duração = MP3 (`-shortest`).

1. Um clipe por beat do storyboard, já em 9:16. Still = zoom lento na direção do assunto. Vídeo = sem zoom extra.
2. Hard cut. Sem dip preto entre planos, sem whip, glitch, flash branco ou ciano.
3. Sem `drawtext`. Logo grande (~520px, fade-in ~0,4s) só no beat do CTA.
4. `ffprobe` fps e duração de cada clipe. Concat com caminhos absolutos `/`.
5. PowerShell: `$ErrorActionPreference = 'Continue'`. Sem `-filter_script`. `${frames}:s=1080x1920`.

Checar JPG no meio de frases-chave e no CTA. Entregar `out/fatonauta-<slug>.mp4`.
