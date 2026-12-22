---
name: fatonauta-tendencias
description: >-
  Pesquisa tendências do nicho Fatonauta e monta o plano Tier S da semana
  (7 Shorts). Use quando o usuário pedir tendências, plano da semana, Tier S,
  calendário semanal, o que postar nos próximos 7 dias, ou mencionar
  fatonauta-tendencias / trends do Fatonauta.
---

# Fatonauta — Tendências (ciclo semanal Tier S)

## Objetivo

A cada **7 dias**, descobrir o que está quente no nicho e entregar:

1. Candidatos **Tier S** da semana (só o que vale postar agora)
2. **Plano de 7 dias** (1 Short/dia) — somente Tier S
3. Relatório em `trends/` + atualização de `canal/calendario-semanal.md`

Não gerar calendário de 30 dias. Não preencher a semana com Tier A por padrão.

## Antes de pesquisar

Ler:

- [canal/identidade.md](../../../canal/identidade.md)
- [canal/temas-tier.md](../../../canal/temas-tier.md)
- [canal/calendario-semanal.md](../../../canal/calendario-semanal.md) (semana atual / evitar repetir o mesmo ângulo)

## Regra de ouro

| Publicar esta semana | Só se for Tier S |
|----------------------|------------------|
| Tier A | Backlog — só entra se **subir para S** por evidência forte nesta rodada |
| Novo tema | Pode virar S se views/spike + encaixe no nicho; propor e usar se o usuário não restringir |

Critérios para **Tier S**:

- Evidência recente (últimos 7–14 dias) **ou** evergreen com histórico viral claro no nicho
- Visual forte em Short (35–60s)
- Um fato / um paradoxo / um “e se…” claro
- Alinhado a: ciência, espaço, história factual, mundo, tecnologia

## Workflow

```
Semana Fatonauta (Tier S):
- [ ] 1. Coletar fontes do nicho
- [ ] 2. Filtrar só sinal útil (ignorar humor/desafio BR)
- [ ] 3. Classificar candidatos → Tier S (e o que sobe de A)
- [ ] 4. Montar 7 títulos (1/dia), alternando nichos
- [ ] 5. Salvar trends/YYYY-MM-DD-tendencias.md
- [ ] 6. Atualizar canal/calendario-semanal.md
```

### 1. Coletar fontes

WebSearch + WebFetch. Detalhes em [fontes.md](fontes.md).

Mínimo:

| Camada | O quê |
|--------|--------|
| Ciência/fatos Shorts | views/dia |
| História Shorts | personagem / twist |
| Espaço | Voyager, ISS, Marte, Sol, buracos negros |
| BR filtrado | só temas factuais do chart Shorts BR |

### 2. Filtrar

**Incluir:** paradoxo físico, corpo, animal-superpoder, espaço concreto, “e se…”, origem impossível, história com personagem.

**Excluir:** desafio, humor vazio, lifestyle, unboxing, kids, celebridade sem fato.

### 3. Classificar Tier S

Para cada candidato:

| Campo | Valor |
|-------|--------|
| Tema | … |
| Evidência | views / views-dia / spike |
| Tier | S / candidato-S (ex-A) / descartar |
| Ângulo | 1 frase |
| Risco factual | baixo/médio/alto |

Precisa de **pelo menos 7 temas Tier S**. Se faltar:

1. Novo ângulo de um S já conhecido (não o mesmo título da semana passada)
2. Evergreen viral do nicho (dedos, gecko, ouro, bala…)
3. Só então propor subir um Tier A → S (explicar o porquê)

### 4. Plano de 7 dias

Exatamente **7 linhas**, dias 1–7 da semana:

- Só Tier S
- Alternar nichos (evitar 3× espaço seguidos se houver opção)
- 1 fato por título, PT-BR, tom Fatonauta
- Preferir fórmulas: negação · pergunta · número surreal · “e se…”

### 5–6. Persistir

1. `trends/YYYY-MM-DD-tendencias.md` — template em [output-template.md](output-template.md)
2. Sobrescrever `canal/calendario-semanal.md` com a semana nova (manter status pendente)

Não editar `temas-tier.md` sem confirmação do usuário — no relatório, **propor** novos S ou promoções A→S.

## Resposta ao usuário

1. **Resumo** (2–3 linhas)
2. **Tier S desta semana** (tabela: tema · evidência · por que S)
3. **Plano 7 dias** (tabela pronta para postar)
4. **Promoções / novos S** (se houver)
5. **Arquivos** atualizados (`trends/…` + `calendario-semanal.md`)

## Fact-check

Não inventar views. Sem métrica → “mencionado / sem métrica”.  
História e números sensíveis → “validar fontes antes do roteiro”.
