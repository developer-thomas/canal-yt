// Pede thumb e música de fundo ao Manus, no modo leve (usa os créditos diários do plano grátis).
//
//   node ferramentas/manus.mjs conta                               saldo (não gasta)
//   node ferramentas/manus.mjs thumb  <roteiro.md> [--nota "..."]  gasta créditos
//   node ferramentas/manus.mjs musica <roteiro.md> [--segundos 45] gasta créditos
//   node ferramentas/manus.mjs buscar <task_id> <pasta>            baixa o resultado de um pedido anterior
//
// A chave fica no .env (MANUS_API_KEY) e nunca é impressa.
import fs from 'fs';
import path from 'path';

const raiz = path.resolve(import.meta.dirname, '..');
const falhar = (m) => { console.error(m); process.exit(1); };
try { process.loadEnvFile(path.join(raiz, '.env')); } catch { falhar('Não achei o arquivo .env.'); }
const chave = process.env.MANUS_API_KEY?.trim();
if (!chave) falhar('Falta a linha MANUS_API_KEY= no .env.');

async function api(rota, corpo) {
  const r = await fetch(`https://api.manus.ai/v2/${rota}`, {
    method: corpo ? 'POST' : 'GET',
    headers: { 'x-manus-api-key': chave, ...(corpo ? { 'Content-Type': 'application/json' } : {}) },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.ok === false) falhar(`Manus ${r.status}: ${j.error?.code ?? ''} ${j.error?.message ?? r.statusText}`);
  return j;
}

const saldo = async () => (await api('usage.availableCredits')).total_credits;

function lerRoteiro(arquivo) {
  if (!arquivo || !fs.existsSync(arquivo)) falhar('Informe o caminho do roteiro.md.');
  const t = fs.readFileSync(arquivo, 'utf8').replace(/\r\n/g, '\n');
  const titulo = t.match(/^\*\*Título:\*\*\s*(.+)$/m)?.[1].trim();
  const narracao = t.split(/^## Narração\s*$/m)[1]?.split(/^## /m)[0]
    .split('\n').filter((l) => l.trim() && !l.includes('Segue o Fatonauta')).join('\n');
  if (!titulo || !narracao) falhar('Roteiro sem **Título:** ou sem a seção "## Narração".');
  const slug = path.basename(path.dirname(path.resolve(arquivo)));
  const capa = (campo) => t.match(new RegExp(`^\\*\\*Capa \\(${campo}\\):\\*\\*\\s*(.+)$`, 'm'))?.[1].trim();
  return { titulo, narracao, capaTexto: capa('texto'), capaCena: capa('cena'), producao: path.join(raiz, 'producao', slug) };
}

const pedidos = {
  thumb: ({ titulo, narracao, capaTexto, capaCena }) => ({
    pasta: 'out',
    texto: `Gere UMA imagem de capa vertical 9:16 (1080x1920) para um YouTube Short brasileiro de curiosidades. Ela precisa fazer quem está passando o dedo parar.
Título do vídeo: "${titulo}"
Narração:
${narracao}

CENA: ${capaCena ?? 'o instante mais tenso ou estranho do fato, o que parece que não devia ser possível.'}
TEXTO NA IMAGEM: ${capaTexto ? `exatamente "${capaTexto}", sem trocar, cortar nem acrescentar palavra.` : 'de 2 a 4 palavras em português, com verbo, que abram uma dúvida sem entregar a resposta.'}

Composição:
- Um assunto só, enorme, em close, ocupando mais da metade do quadro, no instante em que algo está acontecendo.
- Fotografia realista e cinematográfica: luz dramática, contorno de luz no assunto, fundo escuro e desfocado, contraste entre cor quente e cor fria, cores vivas. Nada apagado, lavado ou com cara de foto de banco de imagem.
- Texto gigante em letra grossa e condensada, caixa alta, em 2 ou 3 linhas, branco, com UMA palavra-chave em amarelo vivo, contorno preto grosso e sombra. Precisa ser lido numa miniatura do tamanho de um dedo.
- Texto no terço de cima, sem cobrir o ponto principal da cena. Nada importante nos 25% de baixo nem na borda direita, que o aplicativo cobre.

Fidelidade: a imagem não pode mostrar o que a narração desmente (idade, tamanho, época, objeto ou resultado errado). Sem logo, sem marca d'água, sem seta, sem círculo vermelho, sem emoji, sem números ou afirmações que a narração não diz.
Não pesquise nem escreva relatório. Entregue apenas o arquivo PNG.`,
  }),
  musica: ({ titulo, narracao }, segundos) => ({
    pasta: 'musica',
    texto: `Gere UMA música de fundo com o modelo Lyria 3.5, instrumental, sem voz e sem letra, com cerca de ${segundos} segundos.
Ela toca baixinho atrás de uma narração. Tema do vídeo: "${titulo}"
Narração:
${narracao}

O clima deve combinar com o tema, sem melodia que dispute com a fala e sem imitar música ou artista existente.
Não pesquise nem escreva relatório. Entregue apenas o arquivo MP3.`,
  }),
};

async function buscar(taskId, pasta) {
  const fim = Date.now() + 15 * 60 * 1000;
  for (;;) {
    const { messages = [] } = await api(`task.listMessages?task_id=${taskId}&order=desc&limit=100`);
    const estado = messages.find((m) => m.type === 'status_update')?.status_update;
    if (estado?.agent_status === 'error') falhar(`O Manus falhou: ${messages.find((m) => m.type === 'error_message')?.error_message?.content ?? 'sem detalhe'}`);
    // cascadeJobCall é só a espera pela geração terminar; o resto pede gente
    if (estado?.agent_status === 'waiting' && estado.status_detail?.waiting_for_event_type !== 'cascadeJobCall') falhar(`O Manus parou pedindo uma resposta. Abra o pedido no site: https://manus.im/app/${taskId}`);
    if (estado?.agent_status === 'stopped') {
      const anexos = messages.flatMap((m) => m.assistant_message?.attachments ?? []).filter((a) => a.url);
      if (!anexos.length) falhar(`Terminou sem arquivo. Resposta: ${messages.find((m) => m.type === 'assistant_message')?.assistant_message?.content ?? 'nenhuma'}`);
      fs.mkdirSync(pasta, { recursive: true });
      for (const a of anexos) {
        const nome = path.basename(a.filename || 'arquivo').replace(/[^\w.\-]+/g, '_');
        let destino = path.join(pasta, `manus-${nome}`);
        for (let n = 2; fs.existsSync(destino); n++) destino = path.join(pasta, `manus-${n}-${nome}`);
        const r = await fetch(a.url);
        if (!r.ok) falhar(`Não consegui baixar ${nome}: ${r.status}`);
        fs.writeFileSync(destino, Buffer.from(await r.arrayBuffer()), { flag: 'wx' });
        console.log(path.relative(raiz, destino));
      }
      return;
    }
    if (Date.now() > fim) falhar(`Ainda rodando depois de 15 minutos. Depois use: node ferramentas/manus.mjs buscar ${taskId} <pasta>`);
    await new Promise((ok) => setTimeout(ok, 10000));
  }
}

const [comando, alvo, ...resto] = process.argv.slice(2);

if (comando === 'conta') {
  const c = await api('usage.availableCredits');
  console.log(`Créditos disponíveis: ${c.total_credits} (renovação diária: ${c.refresh_credits ?? 0} de ${c.max_refresh_credits ?? 0})`);
} else if (comando === 'thumb' || comando === 'musica') {
  const i = resto.indexOf('--segundos');
  const segundos = i >= 0 ? Number(resto[i + 1]) : 45;
  const roteiro = lerRoteiro(alvo);
  const pedido = pedidos[comando](roteiro, segundos);
  // --nota "...": correção ou detalhe que o roteiro sozinho não diz
  const n = resto.indexOf('--nota');
  const texto = n >= 0 && resto[n + 1] ? `${pedido.texto}\nAtenção: ${resto[n + 1]}` : pedido.texto;
  const { pasta } = pedido;
  const antes = await saldo();
  // clear_connectors: o pedido não enxerga e-mail, agenda nem outras contas ligadas ao Manus
  const t = await api('task.create', { message: { content: texto }, agent_profile: 'lite', clear_connectors: true });
  console.log(`Pedido ${t.task_id} criado. Saldo antes: ${antes}`);
  await buscar(t.task_id, path.join(roteiro.producao, pasta));
  console.log(`Saldo depois: ${await saldo()}`);
} else if (comando === 'buscar' && alvo && resto[0]) {
  await buscar(alvo, path.resolve(resto[0]));
} else {
  falhar('Uso: node ferramentas/manus.mjs conta | thumb <roteiro.md> | musica <roteiro.md> [--segundos 45] | buscar <task_id> <pasta>');
}
