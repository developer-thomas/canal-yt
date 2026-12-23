// Narração pelo ElevenLabs.
//
//   node ferramentas/narrar.mjs conta                      plano, créditos e últimas gerações
//   node ferramentas/narrar.mjs usar <id-do-historico>     grava a voz e o modelo daquela geração
//   node ferramentas/narrar.mjs gerar <roteiro.md> [--tomadas 2] [--entonacao]
//
// --entonacao usa a seção "## Narração com entonação" (marcações entre colchetes, modelos v3 e v4).
//
// A chave fica no .env (ELEVENLABS_API_KEY). Ela nunca é impressa.
// "gerar" gasta créditos.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://api.elevenlabs.io/v1';
const CONFIG = path.join(raiz, 'canal', 'narracao.json');

const falhar = (mensagem) => {
  console.error(mensagem);
  process.exit(1);
};

try {
  process.loadEnvFile(path.join(raiz, '.env'));
} catch {
  // sem .env: vale a variável de ambiente, se existir
}
const chave = process.env.ELEVENLABS_API_KEY?.trim();
if (!chave) falhar('Sem chave. Crie o arquivo .env com ELEVENLABS_API_KEY=...');

async function chamar(rota, opcoes = {}) {
  const resposta = await fetch(API + rota, {
    ...opcoes,
    headers: { 'xi-api-key': chave, ...opcoes.headers },
  });
  if (resposta.ok) return resposta;
  const corpo = await resposta.text();
  let detalhe = corpo;
  try {
    const d = JSON.parse(corpo).detail;
    detalhe = typeof d === 'string' ? d : [d?.status, d?.code, d?.message].filter(Boolean).join(' | ');
  } catch {
    // corpo não é JSON
  }
  const erro = new Error(`ElevenLabs respondeu ${resposta.status}: ${detalhe.slice(0, 300)}`);
  erro.status = resposta.status;
  throw erro;
}

// No histórico, o que foi gerado pelo site vem como "diálogo": a voz fica dentro dele.
const vozDe = (i) => ({
  id: i.voice_id ?? i.dialogue?.[0]?.voice_id,
  nome: (i.voice_name ?? i.dialogue?.[0]?.voice_name)?.trim(),
});

// O histórico chama de "similarity" o que a geração chama de "similarity_boost".
const ajustesDe = (s) => {
  const a = {
    stability: s?.stability,
    similarity_boost: s?.similarity_boost ?? s?.similarity,
    style: s?.style,
    speed: s?.speed,
  };
  const usados = Object.entries(a).filter(([, v]) => typeof v === 'number');
  return usados.length ? Object.fromEntries(usados) : null;
};

const historico = async (quantos = 30) =>
  (await (await chamar(`/history?page_size=${quantos}`)).json()).history ?? [];

async function conta() {
  try {
    const a = await (await chamar('/user/subscription')).json();
    console.log(`Plano: ${a.tier}`);
    console.log(`Créditos usados no período: ${a.character_count} de ${a.character_limit}`);
  } catch (e) {
    console.log(`Plano e créditos: não consegui ler (${e.message})`);
  }
  try {
    const itens = await historico();
    if (!itens.length) return console.log('Histórico vazio.');
    console.log('\nÚltimas gerações:');
    for (const i of itens.filter((x) => x.character_count_change_to > x.character_count_change_from)) {
      const data = new Date(i.date_unix * 1000).toISOString().slice(0, 10);
      const voz = vozDe(i);
      const trecho = (i.text ?? i.dialogue?.[0]?.text ?? '').replace(/\s+/g, ' ').slice(0, 60);
      console.log(`${i.history_item_id} | ${data} | ${voz.nome} (${voz.id}) | ${i.model_id} | ${trecho}`);
    }
  } catch (e) {
    console.log(`Histórico: não consegui ler (${e.message})`);
  }
}

async function usar(id) {
  if (!id) falhar('Diga o id do histórico. Veja com: node ferramentas/narrar.mjs conta');
  const item = (await historico(1000)).find((i) => i.history_item_id === id);
  if (!item) falhar('Id não encontrado no histórico.');
  const config = {
    voz_id: vozDe(item).id,
    voz_nome: vozDe(item).nome,
    modelo: item.model_id,
    ajustes: ajustesDe(item.settings),
  };
  fs.writeFileSync(CONFIG, JSON.stringify(config, null, 2) + '\n');
  console.log(`Gravado em canal/narracao.json: ${config.voz_nome}, ${config.modelo}`);
}

function lerNarracao(arquivo, titulo) {
  const texto = fs.readFileSync(arquivo, 'utf8').replace(/\r\n/g, '\n');
  if (!/\*\*Status:\*\*\s*aprovado/i.test(texto)) falhar('Roteiro sem "Status: aprovado". Não gerei nada.');
  const secao = texto.split(new RegExp(`^## ${titulo}\\s*$`, 'm'))[1]?.split(/^## /m)[0]?.replace(/^---\s*$/gm, '').trim();
  if (!secao) falhar(`Não achei a seção "## ${titulo}".`);
  // a chamada final leva emoji e tags de propósito; o resto não pode ter emoji
  if (/【|\*\*|\p{Extended_Pictographic}/u.test(secao.replace(/^.*Segue o Fatonauta.*$/gm, ''))) {
    falhar('A narração tem rótulo ou emoji (formato antigo). Limpe antes de gerar.');
  }
  return secao;
}

async function gerar(arquivo, tomadas, titulo) {
  if (!arquivo || !fs.existsSync(arquivo)) falhar('Diga o caminho de um roteiro.md que exista.');
  if (!fs.existsSync(CONFIG)) falhar('Falta escolher a voz. Rode "conta" e depois "usar <id>".');
  const config = JSON.parse(fs.readFileSync(CONFIG, 'utf8'));
  // "pronuncia" em narracao.json: grafia só para a voz falar certo; o roteiro não muda
  const narracao = Object.entries(config.pronuncia ?? {})
    .reduce((t, [de, para]) => t.split(de).join(para), lerNarracao(arquivo, titulo));

  const nome = path.basename(arquivo) === 'roteiro.md'
    ? path.basename(path.dirname(path.resolve(arquivo)))
    : path.basename(arquivo, '.md');
  const pasta = path.join(raiz, 'narracoes', nome);
  fs.mkdirSync(pasta, { recursive: true });
  console.log(`Voz: ${config.voz_nome} | modelo: ${config.modelo} | ${narracao.length} caracteres x ${tomadas}`);

  let numero = 1;
  for (let feitas = 0; feitas < tomadas; feitas++) {
    let destino;
    do {
      destino = path.join(pasta, `tomada-${String(numero++).padStart(2, '0')}.mp3`);
    } while (fs.existsSync(destino));

    const resposta = await chamar(`/text-to-speech/${config.voz_id}?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: narracao,
        model_id: config.modelo,
        ...(config.ajustes ? { voice_settings: config.ajustes } : {}),
      }),
    });
    fs.writeFileSync(destino, Buffer.from(await resposta.arrayBuffer()));
    console.log(path.relative(raiz, destino).replaceAll('\\', '/'));
  }

  const ficha = path.join(path.dirname(arquivo), 'ficha.json');
  if (fs.existsSync(ficha)) {
    const dados = JSON.parse(fs.readFileSync(ficha, 'utf8'));
    dados.voz = { nome: config.voz_nome, modelo: config.modelo };
    fs.writeFileSync(ficha, JSON.stringify(dados, null, 2) + '\n');
  }
}

const [comando, ...resto] = process.argv.slice(2);
const posicaoTomadas = resto.indexOf('--tomadas');
const tomadas = posicaoTomadas >= 0 ? Number(resto[posicaoTomadas + 1]) : 2;

try {
  if (comando === 'conta') await conta();
  else if (comando === 'usar') await usar(resto[0]);
  else if (comando === 'gerar') {
    if (!Number.isInteger(tomadas) || tomadas < 1 || tomadas > 4) falhar('--tomadas vai de 1 a 4.');
    await gerar(resto[0], tomadas, resto.includes('--entonacao') ? 'Narração com entonação' : 'Narração');
  } else falhar('Comandos: conta | usar <id> | gerar <roteiro.md> [--tomadas 2] [--entonacao]');
} catch (e) {
  falhar(e.message);
}
