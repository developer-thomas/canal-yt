---
name: fatonauta-alta-do-dia
description: >-
  Busca na internet o que está em alta e o que mais se busca hoje no nicho
  Fatonauta (fatos de ciência, espaço, história, mundo e tecnologia, Shorts
  faceless). Use quando o usuário pedir alta do dia, buscas do dia, o que está
  bombando hoje, trending de hoje, ou mencionar fatonauta-alta-do-dia. A data
  da busca é sempre o dia em que a skill foi acionada.
---

# Fatonauta — Alta e busca do dia

Foto de **um dia**. Não monta calendário de 7 dias e não substitui `fatonauta-tendencias`.

## Data

No primeiro passo, fixar a data do acionamento (a data de hoje da sessão, fuso do usuário).

- Toda query leva essa data (`25 de novembro de 2026`, `today`, `YYYY-MM-DD`).
- Não responder com um arquivo de outro dia.
- Se `trends/YYYY-MM-DD-alta.md` já existir, buscar de novo e atualizar o arquivo. A invocação manda, não o cache.

## Nicho

Só o que cabe num Short faceless do Fatonauta: um fato que parece mentira, com ciência, espaço, história factual, mundo ou tecnologia.

Ler [canal/identidade.md](../../../canal/identidade.md) antes de filtrar.

**Fora:** desafio, humor, lifestyle, unboxing, kids, celebridade sem fato.

## Duas buscas, no mesmo dia

Rodar as duas. WebSearch primeiro; WebFetch nas páginas que trouxerem lista datada.

### 1. Em alta

O que está performando agora em Shorts do nicho.

Queries (incluir a data):

- `trending science facts YouTube Shorts today YYYY-MM-DD`
- `trending space astronomy YouTube Shorts today`
- `trending history facts YouTube Shorts today`
- `YouTube Shorts fatos científicos em alta hoje Brasil`
- `YouTube Shorts curiosidades ciência espaço história hoje`

Páginas, se abrirem:

- https://www.veedio.co/trending/youtube-shorts/science-facts
- https://www.veedio.co/trending/youtube-shorts/history
- https://chartslist.com/youtube/shorts/br/

### 2. Em busca

O que as pessoas estão procurando hoje, não só o que já viralizou.

Queries (incluir a data):

- `Google Trends science facts today`
- `YouTube search suggestions "por que" ciência hoje`
- `buscas em alta astronomia fatos científicos hoje Brasil`
- `trending searches space history facts YYYY-MM-DD`

Anotar a pergunta que as pessoas digitam, em PT-BR quando a fonte for BR, senão traduzir o ângulo.

## O que guardar de cada item

| Campo | Regra |
|-------|--------|
| Tema | 1 linha |
| Tipo | alta ou busca |
| Sinal | views, views/dia, posição, ou “sugestão de busca” |
| Por que cabe | 1 frase no tom Fatonauta |
| Já no calendário? | sim/não, olhando `canal/calendario-semanal.md` |

Não inventar número. Sem métrica → “mencionado, sem número”.

View absoluta não prova que o tema é bom: canal grande faz milhões com vídeo comum. Quando der para ver a página do canal, comparar com o que ele costuma fazer e anotar “acima do normal do canal” ou “normal para o canal”. Se não der, escrever “sem comparação”.

Estar em alta não aprova o tema. Quem aprova é a ficha da skill `fatonauta-pauta`.

Entregar de 5 a 10 itens no total, misturando alta e busca. Se a busca do dia vier vazia, dizer isso e não completar com evergreen antigo.

## Arquivo

`trends/YYYY-MM-DD-alta.md` com a data do acionamento:

```markdown
# Alta e busca — YYYY-MM-DD

**Dia da busca:** YYYY-MM-DD
**Nicho:** Fatonauta (ciência, espaço, história, mundo, tecnologia)

## Em alta
| Tema | Sinal | Por que cabe | Já na semana? |

## Em busca
| Pergunta / tema | Sinal | Por que cabe | Já na semana? |

## Fontes
- url — o que foi lido
```

Não alterar `canal/calendario-semanal.md` nem `canal/temas-tier.md`.

## Resposta

1. A data que foi buscada.
2. Tabela **em alta**.
3. Tabela **em busca**.
4. O caminho do arquivo.
