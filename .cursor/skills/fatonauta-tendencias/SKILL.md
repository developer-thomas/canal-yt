---
name: fatonauta-tendencias
description: >-
  Pesquisa o nicho Fatonauta e monta o plano da semana (pelo menos 3 Shorts),
  com temas que passaram da mediana do próprio canal e foram aprovados na ficha
  de assunto. Use quando o usuário pedir tendências, plano da semana, Tier S,
  calendário semanal, o que postar nos próximos 7 dias, ou mencionar
  fatonauta-tendencias / trends do Fatonauta.
---

# Fatonauta — Temas da semana

A cada **7 dias**, entregar:

1. **Pelo menos 3 temas aprovados** na ficha, mais 1 ou 2 de reserva
2. Relatório em `trends/` e `canal/calendario-semanal.md` atualizado

Três temas fortes valem mais que sete medianos. Não gerar calendário de 30 dias. Não completar a semana com tema fraco.

## Antes de pesquisar

Ler `canal/identidade.md`, `canal/temas-tier.md`, `canal/calendario-semanal.md` e o resultado de `node ferramentas/metricas.mjs relatorio`.

## Como saber se um tema foi bem

**Views absolutas não servem.** Dois milhões num canal que sempre faz dois milhões é um dia normal.

Desempenho = views do vídeo ÷ **mediana dos Shorts recentes do mesmo canal** (uns 20 a 30, sem os últimos 3 dias).

| Resultado | Leitura |
|---|---|
| menos de 2× | normal para aquele canal |
| 2× a 5× | chama atenção |
| mais de 5× | fora da curva: estudar |

Um vídeo fora da curva é pista. **Dois canais diferentes** fora da curva com o mesmo assunto é sinal. Sem dados para a mediana, escrever “sem medida”.

## Passos

```
- [ ] 1. Coletar vídeos fora da curva
- [ ] 2. Filtrar
- [ ] 3. Separar janela e ângulo
- [ ] 4. Passar os melhores pela fatonauta-pauta
- [ ] 5. Montar a semana
- [ ] 6. Salvar trends/AAAA-MM-DD-tendencias.md e o calendário
```

### 1. Coletar

Canais e buscas em [fontes.md](fontes.md). Abrir a aba Shorts do canal, anotar as views visíveis, calcular a mediana e destacar o que passou de 2×. Misturar canais grandes e pequenos: nos pequenos, o tema pesa mais que a fama.

### 2. Filtrar

**Entra:** ciência, corpo, animais, espaço, engenharia, história factual, tecnologia, mundo.
**Não entra:** desafio, humor vazio, rotina, unboxing, infantil, celebridade sem fato, tema que só funcionou por meme do momento.

### 3. Janela ou ângulo

Todo tema em alta entra de um destes dois jeitos:

- **Janela:** notícia ou descoberta que ninguém explicou bem em português ainda. Vale por poucos dias.
- **Ângulo:** tema conhecido, com algo verdadeiro que os outros deixaram de fora. Dizer o quê.

Se não for nenhum dos dois, é cópia atrasada. Descartar.

### 4. Ficha

Passar 5 a 8 candidatos pela skill `fatonauta-pauta`. Só os aprovados entram na semana. Os outros vão para o relatório com o motivo. O próprio pool Tier S também passa: estar na lista não dispensa a ficha.

### 5. Semana

- 3 ou mais vídeos, com dias espaçados.
- Nichos e estruturas alternados.
- A cada cinco vídeos, um exploratório: tipo de assunto que o canal ainda não testou.
- Título concreto, com o assunto dentro. Nenhuma fórmula de título (pergunta, negação, número) se destacou na medição, então o fato decide.

### 6. Salvar

`trends/AAAA-MM-DD-tendencias.md` pelo [output-template.md](output-template.md). Sobrescrever `canal/calendario-semanal.md`.

Não editar a tabela de temas em `temas-tier.md` sem confirmação. Propor no relatório.

## Resposta ao usuário

1. Os temas da semana, com o fato em uma frase e por que aguentam o vídeo.
2. O que foi reprovado e o motivo, em uma linha cada.
3. Arquivos atualizados.

Não inventar views. História e números sensíveis: 2 fontes já na ficha.
