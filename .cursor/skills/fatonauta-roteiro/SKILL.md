---
name: fatonauta-roteiro
description: >-
  Conduz o roteiro falado de um Short do Fatonauta (25–60s, um fato, PT-BR):
  três versões do mesmo fato em estruturas diferentes, crítica às cegas,
  checagem de fontes e escolha do usuário. Depois escreve a descrição do vídeo.
  Use quando o usuário pedir roteiro, narração, script do Short, o próximo
  vídeo da semana, ou mencionar fatonauta-roteiro.
---

# Fatonauta — Roteiro de Short

Entrega **três roteiros do mesmo fato** para o usuário escolher. Não monta vídeo e não gera MP3.

A pergunta que guia tudo: *que dúvida mantém a pessoa aqui nos próximos 5 segundos?*

## Antes de escrever

1. Ler [canal/voz.md](../../../canal/voz.md), [canal/estruturas.md](../../../canal/estruturas.md) e [canal/identidade.md](../../../canal/identidade.md).
2. Tema: o que o usuário pedir ou o próximo pendente de [canal/calendario-semanal.md](../../../canal/calendario-semanal.md).
3. Precisa existir `canal/pautas/<slug>.md` com veredito **aprovado**. Criar `canal/videos/AAAA-MM-DD-slug/` (data prevista de publicação) e copiar a ficha para `pauta.md`. Se não existir, rodar a skill `fatonauta-pauta` primeiro. Tema reprovado não vira roteiro, salvo se o usuário mandar.

Tudo deste vídeo fica nessa pasta.

## Passos

```
- [ ] 1. Cinco abordagens      → abordagens.md
- [ ] 2. Três roteiros         → versoes/a.md, b.md, c.md
- [ ] 3. Crítica às cegas      → avaliacao.json
- [ ] 4. Correção (até 2 rodadas)
- [ ] 5. Fontes e travas
- [ ] 6. Usuário escolhe       → roteiro.md
- [ ] 7. Descrição e ficha     → roteiro.md, ficha.json
```

### 1. Cinco abordagens

Cinco linhas, cada uma com uma estrutura diferente que o fato **aguenta** (campo “Exige”): primeira frase, virada do meio, última frase. Escolher três. Pelo menos uma foge do que o canal fez nos últimos cinco vídeos. Anotar por que as outras duas ficaram de fora.

### 2. Três roteiros

Três chamadas separadas ao agent `fatonauta-roteirista`, em paralelo, uma por estrutura. Passar só o caminho da pauta, a estrutura e onde salvar. Uma chamada não vê o texto da outra: é o que impede três versões iguais.

### 3. Crítica às cegas

Uma chamada ao agent `fatonauta-critico` por roteiro, em modo leitura. Colar **só a narração**, sem título, estrutura, autor, nem pedido de elogio ou de rigor. O crítico roda em modelo de outra família: quem escreve tende a gostar do próprio texto.

Conferir cada defeito antes de aceitar. Crítica que não aponta um trecho não conta.

### 4. Correção

Devolver ao roteirista só os defeitos de gravidade alta e média que você confirmou. Nova leitura do crítico, em chamada nova: a versão corrigida fica se os defeitos sumiram e não apareceu outro grave. No máximo 2 rodadas. Se não melhora, trocar a abordagem em vez de polir.

**O crítico não escolhe roteiro e não dá nota.** No teste com 52 pares de vídeos reais ele acertou 20 e errou 26: acha defeito, mas não prevê o que vai bem. Não apresentar a opinião dele como previsão. Resultado em [docs/inteligencia-editorial/07-teste-do-critico.md](../../../docs/inteligencia-editorial/07-teste-do-critico.md).

### 5. Fontes e travas

Uma chamada ao agent `fatonauta-verificador` por roteiro. Ele confere contra os trechos copiados na pauta, porque agente auxiliar não tem acesso à internet. O que ele marcar como “sem trecho” é pesquisado por você, no chat principal. Sem 2 fontes, sai da fala.

### 6. Usuário escolhe

Mostrar os três completos, em linguagem simples:

- o texto;
- uma linha: o que prende nele;
- uma linha: onde o crítico sairia;
- a duração estimada.

Dizer qual você escolheria e por quê, e perguntar qual vai. Pode misturar: “começo do A com o final do C”. Nesse caso, o texto misturado passa de novo pelos passos 3 e 5.

`Status: aprovado` só quando o usuário disser que pode gravar.

### 7. Descrição e ficha

Depois da escolha, completar `roteiro.md` e criar `ficha.json` a partir de [ficha-modelo.json](ficha-modelo.json). A **hipótese** é escrita antes de publicar, uma por vídeo: “abrir pelo hálito em vez de pergunta segura mais gente nos primeiros 15 s”. A cada cinco vídeos, um é exploratório: estrutura ou tipo de tema que o canal nunca usou.

## roteiro.md

```markdown
# Roteiro — AAAA-MM-DD

**Título:** …
**Estrutura:** …
**Duração estimada:** …–… s (o tempo real sai da narração)
**Status:** aguardando aprovação
**Foco:** o que a fala explica, em ordem. O que ficou de fora de propósito.
**Base factual:** … (fonte 1; fonte 2)
**Capa (texto):** 2 a 4 palavras, com verbo, sem entregar a resposta
**Capa (cena):** o que a thumb mostra, em uma linha

---

## Narração

[texto corrido, em blocos de fôlego, sem rótulo e sem emoji]

## Visual

1. … (o que cada momento mostra; marcar o **plano-prova**)

## Descrição

…
```

A narração vai para o ElevenLabs como está. Não usar tag entre colchetes: em voz que não é v3 ou v4 ela é lida em voz alta. Versão com tags, se houver, vai em `## Narração com entonação`.

**Chamada final:** se o fato contado não chega a 1 minuto, fechar a narração, em bloco próprio, com esta linha, exatamente assim, com o emoji e as marcações (vale para voz v3 ou v4):

`🙂 [warmly] Segue o Fatonauta. [inviting] Amanhã, outro fato que parece mentira`

O total continua até 60s. A chamada não entra no texto enviado ao crítico nem ao verificador.

**Título:** concreto, com o assunto dentro. “Ele colocava neve na boca antes do tiro” diz mais que “O detalhe que revelava a posição”. Não prometer o que a fala não entrega. Não entregar o final quando a estrutura guarda o final.

## Descrição

É o texto da descrição do YouTube, não um segundo roteiro. Só a explicação do porquê, curta, no tom da fala. Sem data, sem medida, sem nome de teste, sem fonte.

1. Uma frase de abertura, própria deste fato. Muda em todo vídeo.
2. O que acontece, em duas frases curtas.
3. `O motivo?` e a causa física, em linguagem falada.
4. O limite do fato, uma pergunta e `Comenta aí!`
5. Uma linha de hashtags, logo abaixo.

Hashtags:

- 5 a 8. Nunca passar de 15: acima disso o YouTube ignora as hashtags do vídeo.
- As 3 primeiras aparecem acima do título: o nicho deste fato, `#curiosidades` (ou `#historia`) e `#shorts`.
- Completar com a base de `canal/identidade.md` que couber. Sem tag de outro nicho.
- Uma ou duas específicas, curtas, em PT-BR, sem acento e sem espaço. Sem medida e sem tag que ninguém busca.
- A sequência muda com o fato.

Crédito de imagem CC BY, quando houver, vai no fim.

## O que não entra

- Outra despedida ou convite além da chamada fixa.
- Texto na tela, legenda, marca d'água. A legenda é feita pelo usuário, fora da ferramenta.

## Se o usuário tiver pressa

Pode pedir uma versão só. Ainda assim: pauta, um roteiro, uma crítica e a checagem de fontes.
