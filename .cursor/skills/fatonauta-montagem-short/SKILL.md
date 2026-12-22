---
name: fatonauta-montagem-short
description: >-
  Monta um YouTube Short 9:16 do Fatonauta a partir da narração em MP3.
  Use quando o usuário enviar um áudio de narração, pedir para montar, editar
  ou gerar o vídeo do Short, ou mencionar montagem do Fatonauta. Sincroniza
  cada frase com uma imagem ou clipe real, sem legenda e sem marca d'água.
---

# Montagem de Short — Fatonauta

Entrada obrigatória: **MP3 da narração** que o usuário enviar.  
Roteiro em `canal/roteiros/` só alinha o sentido; o timer sai do áudio.

Saída: `producao/AAAA-MM-DD-slug/out/fatonauta-<slug>.mp4`  
1080×1920 · 30 fps · duração = duração do MP3.  
Na mesma pasta, a thumb: `fatonauta-<slug>-thumb.jpg`.

## Pipeline

1. Copiar o MP3 para `producao/<slug>/narracao.mp3`.
2. `silencedetect` (`noise=-32dB:d=0.18`). Cada pausa ≥0,35s é troca de plano.
3. Uma imagem ou um clipe **por frase**, mostrando o que a frase diz naquele instante (vidro liso, pata, pelo, vácuo). Não um plano genérico do assunto. Não repetir o mesmo poço, animal ou objeto em frases diferentes.
4. Buscar **vídeo** real da frase antes de foto. Se o stock não mostrar o gesto da frase, gerar vídeo. Foto com Ken Burns só quando a foto já é a coisa dita.
5. Montar e checar frames no tempo de cada frase.
6. Gerar a thumb na mesma entrega do vídeo.

YouTube entra só como referência de edição, nunca como fonte de arquivo.

## Fontes (antes de gerar)

A maior parte dos planos é vídeo: arquivo ou stock, e clipe gerado quando a frase não aparece pronta. Foto com Ken Burns só se a foto for a coisa dita (a tampa do poço, o pássaro, o nariz do trem).

Para cada frase, buscar em pelo menos três famílias abaixo. Anotar no storyboard a URL e a licença. Plano gerado registra o que foi buscado e o que não apareceu.

| Família | Onde |
|---------|------|
| Arquivo do assunto | NASA Image and Video Library, NASA SVS, ESA Multimedia, ESO, NOAA, USGS |
| Vídeo livre | Pexels, Pixabay, Mixkit, Coverr |
| Foto e acervo | Wikimedia Commons, Internet Archive (domínio público), Library of Congress, Smithsonian Open Access, Wellcome Collection, Flickr The Commons, Unsplash |

Licença: domínio público, CC0 ou estoque que o YouTube pode usar sem marca d'água. CC BY só se o crédito couber na descrição, nunca na tela. Sem watermark de banco.

Gerar vídeo de toda frase que o stock não mostrar (a pedra espremida, a broca entortando, o ar virando onda). O plano gerado tem que ser o gesto daquela frase, não um poço ou uma paisagem genérica.

## Transição (faceless, 2026)

O que os canais faceless de narração usam agora, e o que fica de fora:

| Usar | Não usar |
|------|----------|
| **Hard cut** na pausa da frase | Whip, glitch, RGB, star wipe, zoom-punch |
| Zoom lento (Ken Burns) **só em foto parada**, na direção do assunto | Zoom extra em clipe que já se move |
| Plano novo a cada frase (~2–4s) | Dip preto em todo corte |
| Fade preto só na abertura e no CTA | Flash branco ou ciano |

O corte é a transição. Decoração chama atenção para a edição.

## Tela

- Sem legenda, sem cartão de texto, sem watermark.
- Logo grande só quando a fala entra em “Segue o Fatonauta…”.
- Todo clipe em 30 fps antes do concat. Caminhos do concat em absoluto com `/`.
- FFmpeg 9: `-vf` / `-filter_complex` inline. No PowerShell, `${var}` antes de `:`.

## Thumb

Sai junto com o MP4. 1080×1920.

- Poucas palavras do gancho, em português, grandes, com contorno escuro. O número ou a negação do título entram quando forem o fato.
- A imagem é o fato do hook, com contraste forte. Não um frame qualquer do vídeo e não a logo.
- Texto no miolo da tela, longe da borda de baixo, onde o app cobre.
- Sem marca d'água. Sem grau, data ou afirmação que o roteiro não diz.
- O vídeo continua sem texto. A thumb é o único lugar com letras.

## Checagem

Extrair um JPG no meio de 4 frases e no CTA. A imagem tem que ser a daquela frase, sem texto. O CTA mostra a logo. Se falhar, corrigir e reexportar.
