---
name: fatonauta-storyboard
description: >-
  Quebra o MP3 do Fatonauta em um plano por frase. Use antes dos assets.
  O timer vem do silencedetect, não do roteiro.
---

1. `ffprobe` a duração do MP3.
2. `ffmpeg -af silencedetect=noise=-32dB:d=0.18`.
3. Corte em cada `silence_end` com pausa ≥0,35s. A imagem da linha é o que a frase diz.
4. Transição: hard cut. Sem dip preto entre planos.
5. CTA = “Segue o Fatonauta…”. Logo só a partir desse instante.
6. Sem watermark e sem legenda.

Salvar `producao/<slug>/storyboard.md`:

| # | início | fim | frase | visual |
|---|--------|-----|-------|--------|
