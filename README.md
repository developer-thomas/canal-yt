# Fatonauta — ferramenta-ia

Ecossistema Cursor do canal **Fatonauta** (YouTube, faceless).

## Como usar

Pelo menos 3 vídeos por semana. Copie a frase no chat do Cursor:

| Etapa | O que pedir |
|---|---|
| 1. Planejar a semana | “Roda fatonauta-tendencias e monta a próxima semana” |
| 2. Testar um tema | “Faz a pauta de [tema]” |
| 3. Escrever | “Faz o roteiro de [tema]”. Você recebe 3 e escolhe 1 |
| 4. Narrar e montar | “Monta o Short de [tema]”. Você ouve 2 versões da voz e escolhe uma |
| 5. Legendar e publicar | Você |
| 6. Guardar o resultado | Exporte o CSV do YouTube Studio e peça “importa as métricas” |

## Estrutura

```
ferramenta-ia/
├── .cursor/skills/      # tendências, alta do dia, pauta, roteiro, montagem
├── .cursor/agents/      # roteirista, crítico, verificador, storyboard, assets, editor
├── canal/
│   ├── identidade.md
│   ├── voz.md                 # como o canal fala
│   ├── estruturas.md          # jeitos de contar um fato
│   ├── temas-tier.md          # lista de temas
│   ├── calendario-semanal.md  # semana atual
│   ├── metricas.csv           # resultados do Studio
│   ├── pautas/                # ficha de cada tema, com fontes
│   ├── videos/                # um vídeo por pasta
│   └── roteiros/              # roteiros antigos
├── ferramentas/         # narração, métricas, preparo do áudio, checagem do vídeo
├── docs/inteligencia-editorial/  # pesquisa e motivos das regras
├── trends/              # histórico das pesquisas
├── AGENTS.md
└── README.md
```

Precisa de Node e ffmpeg instalados. Para a narração automática, um arquivo `.env` com `ELEVENLABS_API_KEY=...` (fica fora do git).

`producao/`, `narracoes/` e os áudios ficam só na máquina. O `.gitignore` deixa de fora o que não é a ferramenta.
