---
name: fatonauta-storyboard
description: >-
  Divide a narração preparada do Fatonauta em planos, um por ideia, com a
  função de cada um. Use antes dos assets. O tempo vem do áudio, não do roteiro.
---

Trabalhar sobre `producao/<slug>/narracao.mp3`, já preparado. Se só existir `narracao-original.mp3`, parar e pedir a preparação.

1. `ffprobe` a duração.
2. `ffmpeg -af silencedetect=noise=-32dB:d=0.18` dá os limites das frases. São pontos possíveis de corte, não cortes obrigatórios.
3. Cortar onde **muda a ideia**. Frase com duas ações pode virar dois planos. Ação contínua pode atravessar duas frases.
4. Dar uma função a cada plano: reconhecer, provar, ampliar ou reagir. Dois seguidos com a mesma função: rever.
5. Marcar o **plano-prova**: nos primeiros 10 s, salvo se a estrutura guarda a revelação, e de novo na virada.
6. Plano 1: assunto grande e em ação desde o quadro zero.
7. Último plano do fato: imagem do fato. Se há a chamada “Segue o Fatonauta”, um plano a mais com a logo, do começo da frase até o fim do áudio.
8. Pessoa ou objeto que se repete: descrever uma vez (rosto, roupa, luz) e usar igual em todos.

Hard cut, sem dip preto, sem watermark, sem legenda.

Salvar `producao/<slug>/storyboard.md`:

| # | início | fim | fala | função | o que acontece na imagem |
|---|--------|-----|------|--------|--------------------------|
