# 06 — Roadmap de implementação

**Situação em 22/12/2026: prioridade alta aprovada e implementada. Média e baixa não foram.**

| Item | Situação | Validação |
|---|---|---|
| A1. Roteiro | Feito | 3 temas refeitos, com 3 estruturas diferentes. Em 22/12/2026 o usuário decidiu seguir com o jeito novo, para testar |
| A2. Crítico | Feito, sem nota e sem duelo; até 2 rodadas | Achou 5 de 5 defeitos plantados ([07](07-teste-do-critico.md)) |
| A3. Teste com vídeos reais | Feito | **Não passou:** 44% por canal, meta de 60%. O crítico só aponta defeitos |
| A4. Tema | Feito | 7 temas com ficha: 4 aprovados, 3 precisam de outro recorte |
| A5. Montagem | Regras e scripts feitos | Scripts testados em áudio e vídeos antigos. **Falta montar um vídeo novo inteiro** |
| A6. Registro | Feito | 10 vídeos registrados. Curva de retenção só de 2; faltam bala e neve |

O texto abaixo é o plano original.

O impacto esperado é qualitativo. Ninguém pode prometer views, e a variação natural é grande demais para isso.

## Prioridade alta

### A1. Fim do molde único de roteiro
- **Problema:** todo vídeo pergunta, repete o óbvio, explica e faz ressalva.
- **Evidência:** par “neve na boca”: ~4 informações em 45 s contra 8 em 33 s. Nas curvas de Voyager e ouro, a maior perda ocorre nos primeiros 13–15 s. Os números **não** mostram que o molde, sozinho, reduz views: “neve na boca” o usa e foi bem.
- **Solução:** ficha → 5 abordagens → 3 roteiros, com biblioteca de estruturas e as novas regras de escrita.
- **Justificativa técnica:** modelo de linguagem segue o exemplo mais concreto do prompt. Com um só exemplo, tudo sai igual a ele.
- **Impacto esperado:** alto em progressão, densidade e variedade.
- **Complexidade:** média. **Componentes:** `fatonauta-roteiro`, `fatonauta-roteirista`, `estruturas.md`, `voz.md`. **Depende de:** nada.
- **Validação:** 3 temas já feitos são refeitos. Em duelo às cegas, você prefere o novo em pelo menos 2. Nenhuma frase repetida. Três estruturas diferentes.

### A2. Crítico independente
- **Problema:** nenhuma etapa procura o ponto em que a pessoa sai.
- **Evidência:** a skill entrega um roteiro e só pede fonte. A comparação de versões do primeiro roteiro foi abandonada.
- **Solução:** leitura linha a linha, notas com trecho citado, duelo com ordem trocada, até 3 rodadas.
- **Justificativa técnica:** viés do modelo a favor do próprio texto, documentado em pesquisa.
- **Impacto esperado:** alto na detecção de defeitos; incerto na previsão de views.
- **Complexidade:** média. **Componentes:** `fatonauta-critico`, `fatonauta-verificador`. **Depende de:** A1.
- **Validação:** com defeitos plantados em 5 roteiros (frase repetida, resposta cedo demais, gancho lento), acha pelo menos 4 em cada 5. Avaliado duas vezes, mantém o vencedor em 80% dos duelos.

### A3. Teste do crítico contra vídeos reais
- **Problema:** uma nota sem validação dá falsa segurança.
- **Evidência:** bons roteiros também ficaram na média (colete e faca). E a avaliação ilustrativa do documento 04 deu 37/100 a “neve na boca”, que teve um dos melhores começos do canal.
- **Solução:** crítico escolhe, sem ver views, o melhor de cada par do mesmo canal.
- **Justificativa técnica:** usa a base já coletada; não espera meses de dados.
- **Impacto esperado:** define quanto confiar na nota. **Complexidade:** baixa. **Componentes:** `dados/`, crítico. **Depende de:** A2.
- **Validação:** acerto acima de 60%, contado por canal, libera a nota como filtro. Abaixo disso, ela só aponta defeitos.

### A4. Ficha de assunto e nova seleção de temas
- **Problema:** temas chegam depois do pico e às vezes não sustentam o vídeo.
- **Evidência:** skill usa views absolutas; UltraMinds listado como brasileiro; tema da neve saiu 2 dias após o Zack.
- **Solução:** ficha obrigatória, desempenho relativo, busca de saturação em português.
- **Justificativa técnica:** o defeito é mais barato de achar no tema do que no vídeo pronto.
- **Impacto esperado:** alto. **Complexidade:** média. **Componentes:** `fatonauta-tendencias`, `fontes.md`, `fatonauta-pauta`, `temas-tier.md`. **Depende de:** nada.
- **Validação:** os temas atuais passam pela ficha; todo reprovado tem motivo específico; todo aprovado tem duas perguntas seguintes e plano-prova.

### A5. Primeiro segundo, ritmo e final
- **Problema:** quadro inicial fraco, 20% de silêncio, volume baixo, logo parado no fim.
- **Evidência:** 8 de 10 quadros iniciais; 2,4 contra 3,0 palavras/s; −6,6 dB; cartão de 3–6 s.
- **Solução:** sem fade inicial, silêncio encurtado, volume normalizado, sem cartão, script de checagem.
- **Justificativa técnica:** views contam do primeiro quadro, mas o alcance depende de quem escolhe ficar.
- **Impacto esperado:** baixo a médio. Os dados do Studio enfraqueceram a ligação entre fala lenta, quadro escuro e abandono (ver documento 03). O volume e o final continuam valendo.
- **Complexidade:** baixa. **Componentes:** skill de montagem, `fatonauta-editor`, `checar.mjs`. **Depende de:** nada.
- **Validação:** no arquivo final, quadro zero com assunto reconhecível, nenhuma pausa longa sem função, volume entre −15 e −13 LUFS, última informação a menos de 1 s do fim.

### A6. Registro e linha de base
- **Problema:** nada se aprende entre um vídeo e outro.
- **Evidência:** nenhum arquivo do projeto guarda resultado.
- **Solução:** `ficha.json` e `metricas.csv`, começando pelos 10 publicados.
- **Justificativa técnica:** sem linha de base não há como dizer se melhorou.
- **Impacto esperado:** alto no médio prazo. **Complexidade:** baixa. **Componentes:** `canal/metricas.csv`, `metricas.mjs`. **Depende de:** você exportar os dados do Studio.
- **Validação:** 10 vídeos preenchidos; a queda de retenção de pelo menos 3 deles ligada à frase exata.

## Prioridade média

| Item | Problema e evidência | Solução e justificativa | Impacto | Complexidade | Componentes e dependências | Validação |
|---|---|---|---|---|---|---|
| **M1. Direção visual por função** | Imagem repete a palavra; atirador muda de rosto | Plano-prova, 4 funções, folha de continuidade. Ver o mecanismo dispensa explicação | Alto | Média | storyboard, assets · A1 | Sem som, uma pessoa de fora diz qual é o fato |
| **M2. Legenda na ferramenta** | Cancelado em 22/12/2026 | A legenda continua sendo feita por fora. Sugestão para a edição manual: letras maiores, 1–4 palavras por vez | – | – | – | – |
| **M3. Render comum** | `render.ps1` refeito em todo vídeo | `render.mjs` lê `storyboard.json`. Menos erro e dados prontos para análise | Médio | Média | editor · nada | Refaz 2 vídeos antigos com a mesma duração e os mesmos cortes |
| **M4. Narração** | Emoji desaconselhado pelo fornecedor | Sem emoji, marcação conforme o modelo, 2 tomadas do gancho | Médio | Baixa | roteiro · saber modelo e voz | Teste às cegas de 3 trechos |
| **M5. Regras sem contradição** | Texto na tela: sim e não. Geração: 1–2 ou todas | Uma fonte por regra; tirar fórmulas de título sem evidência | Médio | Baixa | `identidade.md`, `AGENTS.md`, agents · A1 | Nenhuma regra conflitante em leitura cruzada |

## Prioridade baixa

| Item | Problema e evidência | Solução e justificativa | Impacto | Complexidade | Componentes e dependências | Validação |
|---|---|---|---|---|---|---|
| **B1. API do YouTube Analytics** | Exportar à mão cansa | Leitura automática da retenção | Médio | Alta | `metricas.mjs` · A6 e sua autorização Google | Igual ao Studio em 5 vídeos |
| **B2. Revisão dos pesos** | Pesos são chute inicial | Ajuste com 30+ vídeos | Médio | Média | crítico · A3, A6 | Prevê melhor vídeos que não usou |
| **B3. Coletor de concorrentes** | A pesquisa de hoje foi feita à mão | Script com desempenho relativo, ritmo respeitoso | Médio | Média | tendências · A4 | Reproduz as medianas de 5 canais |
| **B4. Som** | Sem música ou efeito no script | Trilha discreta e efeito só na ação | Baixo | Baixa | editor · M3 | A voz continua clara |
| **B5. Outras plataformas** | Só YouTube | Mesmo vídeo no TikTok e no Reels. Segunda leitura da mesma peça | Incerto | Baixa | publicação · A5 | 10 vídeos com métricas nas duas |

## Ordem sugerida

1. **A6 e A5.** Independentes e rápidos. A linha de base vem antes da mudança.
2. **A4 e A1.** O núcleo.
3. **A2 e A3.** O crítico entra só depois de testado.
4. **M5, M4, M1, M3.**
5. **Pausa para medir**, e então B1 a B5.

## Prazo

A prioridade alta, feita por mim aqui no projeto, cabe em **menos de uma hora de trabalho meu**: cerca de 35 mil tokens de skills, agents e scripts levam uns 4 minutos para escrever, e o resto vai em leitura, testes e nas avaliações do A3. As suas aprovações e a exportação do Studio entram por fora.

O que demora é a evidência: a 3 vídeos por semana, os primeiros 10 saem em 3 a 4 semanas, e os 28 da comparação levam cerca de 9 semanas.

## Como saber se deu certo

Comparar os próximos 28 vídeos com os 10 atuais:

- **Principal:** % que escolheu ver e % média assistida, contra a linha de base do A6.
- **Secundária:** quantos vídeos passam de 1.250 views, a mediana dos canais pequenos. Hoje são 2 em 10.
- **Qualidade:** nenhuma correção factual; estruturas variadas; sua nota de 1 a 5 antes de ver os números.
- **Sinal de alerta:** retenção sobe, mas curtidas e inscritos por mil caem. Quer dizer gancho que promete mais do que entrega.

Se nada mudar em 28 vídeos, o diagnóstico está errado ou incompleto, e a pesquisa volta para tema e distribuição.

## Decisões tomadas em 22/12/2026

| Assunto | Decisão |
|---|---|
| Convite falado e cartão da logo no final | Saem |
| Duração | De 25 a 60 s, conforme o fato |
| Legenda | Continua fora da ferramenta. M2 cancelado |
| Frequência | Pelo menos 3 vídeos por semana, no lugar de 1 por dia |
| Prioridade alta | Aprovada e implementada |

## Dados do canal: o que ainda falta

A exportação do vidIQ de 22/12 traz views, curtidas e comentários, que já eram públicos. **Não traz retenção nem a porcentagem que escolheu ver**, as duas métricas principais deste plano. Ela também mostra 0 views e 9 curtidas em “Roma e urina”, que na página pública tinha 594 views: esse registro não deve ser usado.

**Atualização:** a exportação do Studio chegou no mesmo dia, com 9 vídeos ([dados](dados/studio-2026-12-22.csv)). Linha de base: **54,6% continuaram assistindo e 66,3% de porcentagem média assistida**.

As curvas de Voyager e ouro chegaram e estão no documento 03. Faltam a da bala e a de “neve na boca”, que o Studio processa em até dois dias.
