# AGENTS — Fatonauta / ferramenta-ia

## Contexto

Ecossistema Cursor do canal YouTube **Fatonauta** (faceless: fatos científicos, espaço, história, mundo, tecnologia).

## Ritmo editorial

- **1 Short/dia**
- Planejamento a cada **7 dias**
- Só temas **Tier S** entram na semana
- A cada ciclo: chamar a skill `fatonauta-tendencias`

## Onde está o quê

| Pasta / arquivo | Conteúdo |
|-----------------|----------|
| `canal/identidade.md` | Tom, formato, fórmulas de título |
| `canal/temas-tier.md` | Pool Tier S + backlog A |
| `canal/calendario-semanal.md` | Os 7 títulos da semana atual |
| `.cursor/skills/` | Skills do agente |
| `trends/` | Histórico: semana (`*-tendencias.md`) e dia (`*-alta.md`) |

## Skills

- **fatonauta-tendencias** — pesquisa o nicho, define Tier S da semana, atualiza `calendario-semanal.md` + `trends/`
- **fatonauta-alta-do-dia** — busca o que está em alta e o que mais se busca no nicho, sempre na data em que a skill foi acionada
- **fatonauta-roteiro** — escreve o roteiro falado do Short (um fato, 35–60s) e espera aprovação
- **fatonauta-montagem-short** — monta o Short 9:16 a partir do MP3: uma imagem por frase, hard cut, sem legenda e sem marca d'água

## Agents da montagem

| Agent | Papel |
|-------|--------|
| `fatonauta-storyboard` | Beats e tempos (CTA = início da logo) |
| `fatonauta-assets` | Stock livre + geração. Sem rip de YouTube |
| `fatonauta-editor` | ffmpeg: dip preto, sem legenda, logo só no CTA |

## Regras gerais

1. Português (BR), tom curioso e factual.
2. Um fato por Short; 35–60s.
3. Fact-check ≥2 fontes (história e números sensíveis).
4. Não inventar métricas de views.
5. Não gerar calendário de 30 dias.
6. Novos recursos Cursor ficam em `.cursor/`.
