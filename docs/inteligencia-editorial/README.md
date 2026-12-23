# Inteligência editorial — Fatonauta

Pesquisa, diagnóstico e proposta. Dados de 22/12/2026.

**Situação:** as seis mudanças de prioridade alta foram aprovadas e implementadas em 22/12/2026. As de prioridade média e baixa não foram. Onde os documentos 04 e 05 descrevem notas ou duelo, vale o [07](07-teste-do-critico.md): o crítico só aponta defeitos.

## Documentos

| # | Documento | Entregas pedidas |
|---|---|---|
| 01 | [Pesquisa de concorrentes](01-pesquisa-concorrentes.md) | Canais, vídeos com link e motivo, comparação quantitativa |
| 02 | [Engenharia reversa](02-engenharia-reversa.md) | Padrões, técnicas de roteiro e edição, análise temporal, estruturas |
| 03 | [Diagnóstico técnico](03-diagnostico-tecnico.md) | Diagnóstico da ferramenta, nós contra as referências |
| 04 | [Estratégia editorial](04-estrategia-editorial.md) | Inteligência editorial, sistema de avaliação |
| 05 | [Arquitetura proposta](05-arquitetura-proposta.md) | Arquitetura, ciclo de aprendizado |
| 06 | [Roadmap](06-roadmap.md) | Plano priorizado, validação, decisões |
| 07 | [Teste do crítico](07-teste-do-critico.md) | O que o crítico acerta e o que ele não consegue prever |

Dados: [canais.csv](dados/canais.csv) · [videos-selecionados.csv](dados/videos-selecionados.csv) · [videos-medidos.csv](dados/videos-medidos.csv)

## O que é fato, hipótese e recomendação

**Fatos observados**
- Mediana do canal: 518 views. A dos canais brasileiros com menos de mil inscritos: 1.250.
- Nossa fala tem 2,4 palavras por segundo; a amostra, cerca de 3,0.
- Dentro do mesmo canal, cortes, primeiro corte e volume não distinguem o vídeo que explodiu do comum.
- Fórmulas de título quase não mudam o resultado (3.669 Shorts).

**Hipóteses**
- O convite falado e a logo aceleram a saída no final (curvas de 2 vídeos).
- Fato ligado a objeto comum recebe mais views que fato distante. Na retenção, isso não apareceu.
- Os quatro melhores pararam no fim do lote inicial de exibições.

**Enfraquecidas pelos dados do Studio** (ver [03](03-diagnostico-tecnico.md))
- Fala lenta e quadro inicial escuro como causas de abandono.
- O molde “Se X, por que Y?” como causa de poucas views: “neve na boca” o usa e foi bem.

**Recomendações**
- Trocar o molde por estruturas, ler com crítico independente e medir retenção.

## Limitações

Retenção de concorrentes não é pública e não foi estimada. A análise quadro a quadro é do YouTube; nas outras redes, só contagens públicas. A classificação narrativa foi feita por uma pessoa só (o agente), sem segunda leitura. Os dados do nosso Studio cobrem só 9 vídeos na tabela, mais a leitura inicial de “neve na boca”. Só há curva de retenção de 2 deles.
