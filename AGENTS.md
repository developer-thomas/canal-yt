# AGENTS — Fatonauta / ferramenta-ia

## Contexto

Ecossistema Cursor do canal YouTube **Fatonauta** (faceless: fatos científicos, espaço, história, mundo, tecnologia).

O objetivo é fazer vídeos melhores, não mais vídeos.

## Ritmo editorial

- **Pelo menos 3 Shorts por semana**
- Planejamento a cada **7 dias**, com a skill `fatonauta-tendencias`
- Só entra na semana o tema com **ficha aprovada** (`fatonauta-pauta`)

## Caminho de um vídeo

1. **Tema** — `fatonauta-tendencias` sugere, `fatonauta-pauta` preenche a ficha com fontes. Fato que acaba em 5 segundos volta para a lista.
2. **Roteiro** — `fatonauta-roteiro` escreve 3 roteiros diferentes, passa pelo crítico e pelo verificador. **O usuário escolhe e aprova.**
3. **Narração** — `node ferramentas/narrar.mjs` gera 2 versões no ElevenLabs; **o usuário ouve e escolhe**. Ou ele manda o próprio MP3.
4. **Montagem** — `fatonauta-montagem-short`, a partir do MP3 escolhido. Música de fundo e thumb vêm do Manus (`ferramentas/manus.mjs`), e `musicar.mjs` faz a mistura.
5. **Resultado** — `node ferramentas/metricas.mjs importar "<csv do Studio>" --data AAAA-MM-DD` e depois `relatorio`.

## Onde está o quê

| Pasta / arquivo | Conteúdo |
|-----------------|----------|
| `canal/identidade.md` | Posicionamento, formato, público |
| `canal/voz.md` | Como o Fatonauta fala. Referência: roteiro da Voyager |
| `canal/estruturas.md` | Jeitos de contar um fato e quando usar cada um |
| `canal/temas-tier.md` | Lista de temas + backlog |
| `canal/calendario-semanal.md` | Vídeos da semana atual |
| `canal/pautas/` | Ficha de cada tema, com fontes |
| `canal/videos/` | Um vídeo por pasta: pauta, versões, roteiro, ficha |
| `canal/roteiros/` | Roteiros antigos (molde antigo). Não usar como modelo, exceto Voyager |
| `canal/metricas.csv` | Resultado dos vídeos, exportado do Studio |
| `ferramentas/` | `narrar.mjs`, `manus.mjs`, `musicar.mjs`, `metricas.mjs`, `preparar-audio.mjs`, `checar.mjs` |
| `docs/inteligencia-editorial/` | Pesquisa e motivos das regras |
| `trends/` | Histórico: semana (`*-tendencias.md`) e dia (`*-alta.md`) |

## Skills

- **fatonauta-tendencias** — pesquisa o nicho e propõe os vídeos da semana
- **fatonauta-alta-do-dia** — o que está em alta e o que mais se busca, sempre na data em que foi acionada
- **fatonauta-pauta** — ficha do tema: aprovado, trocar o recorte ou volta para a lista
- **fatonauta-roteiro** — 3 roteiros do mesmo fato (25–60s), crítica, checagem, e espera aprovação
- **fatonauta-montagem-short** — monta o Short 9:16 a partir do MP3, sem legenda e sem marca d'água; logo só no final, com a chamada

## Agents

| Agent | Papel |
|-------|--------|
| `fatonauta-roteirista` | Escreve ou corrige um roteiro por vez |
| `fatonauta-critico` | Lê às cegas e aponta a frase em que a pessoa sairia. **Não dá nota nem escolhe** |
| `fatonauta-verificador` | Compara cada afirmação com o trecho da fonte |
| `fatonauta-storyboard` | Planos e tempos, a partir do áudio preparado |
| `fatonauta-assets` | Stock livre + geração. Sem rip de YouTube |
| `fatonauta-editor` | ffmpeg: sem abertura preta, sem legenda; logo só na chamada final; passa por `checar.mjs` |

Agents não têm acesso à internet. A pesquisa é feita no chat principal e entra na pauta com o trecho copiado.

## Regras gerais

1. Português (BR), tom curioso e factual.
2. Um fato por Short; **25–60s**, conforme o que o fato sustenta.
3. Fact-check ≥2 fontes, com o trecho copiado na pauta.
4. Não inventar métricas de views.
5. Não gerar calendário de 30 dias.
6. Novos recursos Cursor ficam em `.cursor/`.
7. Vídeo com menos de 1 minuto pode terminar com a chamada falada “Segue o Fatonauta. Amanhã, outro fato que parece mentira”, com a logo (`canal/logo.png`) na tela enquanto ela toca. Sem outra despedida.
8. Legenda é feita pelo usuário, fora da ferramenta.
