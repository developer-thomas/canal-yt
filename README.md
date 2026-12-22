# Fatonauta — ferramenta-ia

Ecossistema Cursor do canal **Fatonauta** (YouTube, faceless).

## Ritmo

1. A cada **7 dias**, pedir: *“Roda fatonauta-tendencias”*
2. A skill busca o que está em alta e monta **7 Shorts Tier S**
3. Publicar 1 por dia usando `canal/calendario-semanal.md`

## Estrutura

```
ferramenta-ia/
├── .cursor/skills/fatonauta-tendencias/
├── canal/
│   ├── identidade.md
│   ├── temas-tier.md          # pool S + backlog A
│   └── calendario-semanal.md  # semana atual (7 dias)
├── canal/roteiros/            # roteiros em markdown
├── trends/                    # histórico das pesquisas
├── AGENTS.md
└── README.md
```

`producao/`, `narracoes/` e os áudios ficam só na máquina. O `.gitignore` deixa de fora o que não é a ferramenta.

## Frase pronta

> Roda fatonauta-tendencias e monta o Tier S da próxima semana

Montar o Short (roteiro + MP3): skill `fatonauta-montagem-short`  
(agents: storyboard → assets → editor).
