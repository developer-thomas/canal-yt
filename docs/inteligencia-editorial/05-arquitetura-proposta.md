# 05 — Arquitetura proposta

> **O que mudou na implementação (22/12/2026):** crítico sem nota e sem duelo; no máximo 2 rodadas; `avaliacao.json` não existe; a pesquisa na internet é feita no chat principal, porque os agents não têm acesso a ela. O caminho em vigor está em `AGENTS.md`.

Continua sendo um projeto Cursor: skills, agents, arquivos de texto e scripts pequenos. Node e ffmpeg já estão na máquina. Não há servidor, banco de dados nem Python.

## Visão geral

```mermaid
flowchart TD
  T[Tendências e lista de temas] --> P[Ficha de assunto]
  P -->|reprovada| T
  P --> A[5 abordagens]
  A --> C[3 roteiros]
  C --> K[Crítico: linha a linha, notas e duelo]
  K -->|ordens de correção, até 3 rodadas| C
  K -->|sem ganho| A
  K --> V[Verificador: fontes e travas]
  V -->|afirmação frágil| C
  V --> H{Sua aprovação}
  H --> N[Narração na ElevenLabs]
  N --> S[Storyboard em dados]
  S --> R[Render e checagem técnica]
  R --> Y[Publicação]
  Y --> M[Métricas do Studio]
  M --> L[Registro de aprendizado]
  L -.-> P
  L -.-> A
```

## Componentes

| Componente | Situação | Papel |
|---|---|---|
| `fatonauta-tendencias` | Alterar | Coleta por desempenho relativo; gera candidatos para a ficha |
| `fatonauta-pauta` | Novo (skill) | Ficha, saturação, segunda pergunta |
| `fatonauta-roteiro` | Reescrever | Conduz abordagens, roteiros e rodadas |
| `fatonauta-roteirista` | Novo (agent) | Escreve. Não vê os pesos |
| `fatonauta-critico` | Novo (agent) | Avalia às cegas, em modelo de outra família |
| `fatonauta-verificador` | Novo (agent) | Fontes, exageros, repetição de molde |
| `canal/estruturas.md` | Novo | Biblioteca com “exige” e “não usar quando” |
| `canal/voz.md` | Novo | Voz do canal em exemplos bons e ruins |
| `fatonauta-storyboard` | Alterar | Função de cada plano, continuidade, plano-prova |
| `fatonauta-assets` | Alterar | Regra única sobre gerar ou buscar |
| `fatonauta-editor` | Alterar | Usa o render comum |
| `ferramentas/render.mjs` | Novo | Lê `storyboard.json`. Fim do `render.ps1` manual |
| `ferramentas/checar.mjs` | Novo | Quadro zero, silêncio, volume, duração, final |
| `ferramentas/metricas.mjs` | Novo | Importa a exportação do Studio e gera o relatório |

## Um arquivo por vídeo

`canal/videos/AAAA-MM-DD-slug/`, versionado. Mídia continua em `producao/`, fora do repositório.

| Arquivo | Conteúdo |
|---|---|
| `pauta.md` | Ficha e fontes |
| `abordagens.md` | As 5, com o motivo da escolha |
| `versoes/` | Roteiros A, B, C e rodadas |
| `avaliacao.json` | Notas, trechos, ordens, resultado dos duelos |
| `roteiro.md` | Versão aprovada |
| `storyboard.json` | Tempos, função do plano, fonte, licença |
| `ficha.json` | Características para o aprendizado |

Os roteiros antigos ficam onde estão.

## Ciclo de aprendizado

### O que guardar em `ficha.json`

| Grupo | Campos |
|---|---|
| Tema | nicho, objeto ao alcance (sim/não), crença comum, saturação, origem |
| Narrativa | estrutura, tipo de abertura, segundo da primeira resposta, número de giros, tipo de final |
| Texto | palavras, palavras/s, informações novas por 10 s, notas do crítico |
| Edição | duração, primeiro corte, planos, % de silêncio, volume, legenda, cartão final |
| Produção | voz, modelo, planos gerados ou de banco |
| Publicação | ID, título, data, hora |
| **Hipótese testada** | Uma por vídeo, escrita **antes** de publicar |

### Métricas

Leituras em 48 h, 7 e 28 dias, em `canal/metricas.csv`.

| Métrica | Pergunta que responde |
|---|---|
| Engaged views e % que escolheu ver | O começo funcionou? |
| Retenção aos 3 s, 10 s e no fim | Onde a pessoa sai? |
| % média assistida e duração média | A narrativa sustenta? |
| Curtidas, compartilhamentos, inscritos por mil engaged views | Valeu a pena? |

O YouTube diz considerar quantos escolheram ver, tempo e porcentagem assistidos, curtidas e pesquisas de satisfação ([fonte](https://support.google.com/youtube/answer/11914225)).

**Fase manual:** você exporta do Studio. **Fase automática:** a [YouTube Analytics API](https://developers.google.com/youtube/analytics/channel_reports) entrega a curva de retenção de um vídeo por pedido (`elapsedVideoTimeRatio`). Exige autorização da sua conta Google, criada e concedida por você.

### Da curva para a frase

A curva de retenção é cruzada com os tempos do storyboard. A queda deixa de ser “aos 14 s” e vira “na frase *O casaco branco já cobria o corpo*”. É o retorno mais útil do sistema, e **funciona com um único vídeo**.

### Limites estatísticos

Medi a variação de views dentro de 25 canais pequenos. Ela é enorme (desvio de 1,45 em escala logarítmica). Para comparar dois jeitos de fazer **usando views**, com 80% de chance de detectar a diferença:

| Diferença real | Vídeos por grupo |
|---|---|
| 1,5 vez | ~201 |
| 2 vezes | ~69 |
| 3 vezes | ~28 |

A 3 vídeos por semana, provar pelo número de views que um gancho dobra o resultado (138 vídeos) levaria quase um ano. Consequências para o desenho:

1. **Decidir por retenção e % que escolheu ver.** Devem variar menos. Isso será medido nos dez vídeos atuais antes de virar regra.
2. **Mudar em blocos.** A primeira comparação é “sistema novo contra antigo”, não detalhe contra detalhe.
3. **Mostrar sempre quantos vídeos sustentam a frase.** Menos de 10 por grupo é “observação”. Entre 10 e 27 é “indício”.
4. **Não ajustar pesos antes de 30 vídeos com métricas**, e mudar pouco de cada vez.
5. **Reservar 1 em cada 5 vídeos para explorar**, para o sistema não repetir o que já deu certo.
6. **Correlação não é causa.** Tema e estrutura andam juntos; variar um mantendo o outro sempre que der.

## Alternativas descartadas

| Opção | Motivo |
|---|---|
| Aplicativo com banco de dados | Custo alto para 3 vídeos por semana. Arquivos bastam até centenas de vídeos |
| Um agente que escreve e avalia | Viés a favor do próprio texto |
| Vários críticos votando | Mais custo; reduz o viés sem eliminar. Só se o teste do crítico mostrar ganho |
| Treinar modelo próprio | Dez vídeos não são base de treino |
| Copiar formato que está em alta | Fere a identidade e satura rápido |
