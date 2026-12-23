// Guarda as métricas do YouTube Studio e gera o relatório do canal.
//
//   node ferramentas/metricas.mjs importar "<Dados da tabela.csv>" --data 2026-12-22
//   node ferramentas/metricas.mjs relatorio
//
// Cada importação é uma leitura nova. Repetir a mesma data substitui a leitura daquele dia.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CSV = path.join(RAIZ, 'canal', 'metricas.csv');
const VIDEOS = path.join(RAIZ, 'canal', 'videos');
const COLS = ['id', 'data_leitura', 'titulo', 'publicado', 'duracao_s', 'views', 'views_intencionais', 'continuaram_pct', 'assistido_pct', 'duracao_media_s', 'inscritos', 'curtidas', 'fonte'];

const DE_PARA = {
  'conteúdo': 'id',
  'título do vídeo': 'titulo',
  'horário de publicação do vídeo': 'publicado',
  'duração': 'duracao_s',
  'visualizações': 'views',
  'visualizações intencionais': 'views_intencionais',
  'continuaram assistindo (%)': 'continuaram_pct',
  'porcentagem visualizada média (%)': 'assistido_pct',
  'duração média da visualização': 'duracao_media_s',
  'inscritos': 'inscritos',
  'marcações "gostei"': 'curtidas',
  'marcações gostei': 'curtidas',
};
const OBRIGATORIAS = ['id', 'views_intencionais', 'continuaram_pct', 'assistido_pct'];

function lerCsv(txt) {
  const linhas = [];
  let campo = '', linha = [], aspas = false;
  txt = txt.replace(/^\ufeff/, '');
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (aspas) {
      if (c === '"' && txt[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === ',') { linha.push(campo); campo = ''; }
    else if (c === '\n') { linha.push(campo.replace(/\r$/, '')); linhas.push(linha); linha = []; campo = ''; }
    else campo += c;
  }
  if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
  return linhas.filter((l) => l.some((x) => x !== ''));
}
const esc = (v) => (/[",\n]/.test(String(v ?? '')) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v ?? ''));
const segundos = (v) => (String(v).includes(':') ? String(v).split(':').reduce((a, b) => a * 60 + +b, 0) : v);
const MES = { jan: 1, feb: 2, fev: 2, mar: 3, apr: 4, abr: 4, may: 5, mai: 5, jun: 6, jul: 7, aug: 8, ago: 8, sep: 9, set: 9, oct: 10, out: 10, nov: 11, dec: 12, dez: 12 };
function dataIso(v) {
  const s = String(v).toLowerCase();
  if (/^\d{4}-\d\d-\d\d/.test(s)) return s.slice(0, 10);
  const ano = s.match(/\b(20\d\d)\b/), mes = s.match(/[a-zç]{3,}/g)?.map((m) => MES[m.slice(0, 3)]).find(Boolean), dia = s.match(/\b(\d{1,2})\b(?!\d)/);
  return ano && mes && dia ? `${ano[1]}-${String(mes).padStart(2, '0')}-${dia[1].padStart(2, '0')}` : v;
}
function carregar() {
  if (!fs.existsSync(CSV)) return [];
  const [cab, ...l] = lerCsv(fs.readFileSync(CSV, 'utf8'));
  return l.map((x) => Object.fromEntries(cab.map((c, i) => [c, x[i] ?? ''])));
}
function salvar(rows) {
  rows.sort((a, b) => a.publicado.localeCompare(b.publicado) || a.data_leitura.localeCompare(b.data_leitura));
  fs.writeFileSync(CSV, '\ufeff' + [COLS.join(','), ...rows.map((r) => COLS.map((c) => esc(r[c])).join(','))].join('\n') + '\n');
}
const med = (a) => { a = a.filter((x) => Number.isFinite(x)).sort((x, y) => x - y); return a.length ? (a.length % 2 ? a[a.length >> 1] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2) : NaN; };
const num = (v) => (v === '' || v == null ? NaN : +v);
const f1 = (v) => (Number.isFinite(v) ? v.toFixed(1).replace('.', ',') : '–');
const f0 = (v) => (Number.isFinite(v) ? String(Math.round(v)) : '–');
const forca = (n) => (n < 10 ? 'observação' : n < 28 ? 'indício' : 'comparável');

const [, , cmd, ...args] = process.argv;

if (cmd === 'importar') {
  const arq = args.find((a) => !a.startsWith('--') && a !== args[args.indexOf('--data') + 1]) ?? args[0];
  const iData = args.indexOf('--data');
  const hoje = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const data = iData >= 0 ? args[iData + 1] : hoje;
  if (!/^\d{4}-\d\d-\d\d$/.test(data)) throw new Error('Data inválida. Use --data AAAA-MM-DD');
  const [cab, ...linhas] = lerCsv(fs.readFileSync(arq, 'utf8'));
  const campos = cab.map((c) => DE_PARA[c.trim().toLowerCase()]);
  const faltam = OBRIGATORIAS.filter((o) => !campos.includes(o));
  if (faltam.length) {
    console.error('Este arquivo não serve. Faltam as colunas: ' + faltam.join(', '));
    console.error('No Studio: Estatísticas > Modo avançado > inclua "Continuaram assistindo" e "Porcentagem visualizada média" > exportar. Use o arquivo "Dados da tabela".');
    process.exit(1);
  }
  const antigas = carregar();
  const novas = linhas.map((l) => {
    const r = Object.fromEntries(COLS.map((c) => [c, '']));
    campos.forEach((c, i) => { if (c) r[c] = (l[i] ?? '').trim(); });
    return r;
  }).filter((r) => /^[\w-]{11}$/.test(r.id)).map((r) => ({ ...r, data_leitura: data, publicado: dataIso(r.publicado), duracao_s: segundos(r.duracao_s), duracao_media_s: segundos(r.duracao_media_s), fonte: 'studio' }));
  // o que a exportação não traz (curtidas, por exemplo) é mantido da leitura anterior do mesmo dia
  for (const n of novas) { const a = antigas.find((r) => r.id === n.id && r.data_leitura === n.data_leitura); if (a) for (const c of COLS) if (n[c] === '') n[c] = a[c]; }
  const chave = new Set(novas.map((r) => r.id + r.data_leitura));
  salvar([...antigas.filter((r) => !chave.has(r.id + r.data_leitura)), ...novas]);
  console.log(`${novas.length} vídeos guardados na leitura de ${data}.`);
} else if (cmd === 'relatorio') {
  const todas = carregar();
  const ultima = {};
  for (const r of todas) if (!ultima[r.id] || r.data_leitura > ultima[r.id].data_leitura) ultima[r.id] = r;
  const fichas = {};
  if (fs.existsSync(VIDEOS)) for (const d of fs.readdirSync(VIDEOS)) {
    const p = path.join(VIDEOS, d, 'ficha.json');
    if (fs.existsSync(p)) { const j = JSON.parse(fs.readFileSync(p, 'utf8')); if (j.id) fichas[j.id] = j; }
  }
  const V = Object.values(ultima).map((r) => {
    const dias = (Date.parse(r.data_leitura) - Date.parse(r.publicado)) / 864e5;
    // até 22/12/2026 os vídeos saíram do molde antigo e não têm ficha
    const ficha = fichas[r.id] ?? (r.publicado <= '2026-12-22' ? { sistema: 'antigo', estrutura: 'molde antigo' } : undefined);
    return { ...r, dias, cedo: dias < 2, ficha };
  }).sort((a, b) => num(b.continuaram_pct) - num(a.continuaram_pct));
  console.log('| Vídeo | Intencionais | Continuaram | Assistido | Estrutura | Leitura |');
  console.log('|---|---|---|---|---|---|');
  for (const v of V) console.log(`| ${v.titulo.replace(/#\S+/g, '').trim().slice(0, 48)} | ${f0(num(v.views_intencionais))} | ${f1(num(v.continuaram_pct))}% | ${f1(num(v.assistido_pct))}% | ${v.ficha?.estrutura ?? 'sem ficha'} | ${v.cedo ? 'cedo demais' : v.dias + ' dias'} |`);
  const ok = V.filter((v) => !v.cedo);
  const linha = (nome, g) => console.log(`| ${nome} | ${g.length} | ${f1(med(g.map((v) => num(v.continuaram_pct))))}% | ${f1(med(g.map((v) => num(v.assistido_pct))))}% | ${f0(med(g.map((v) => num(v.views_intencionais))))} | ${forca(g.length)} |`);
  console.log('\nMedianas (sem leituras com menos de 2 dias):\n\n| Grupo | Vídeos | Continuaram | Assistido | Intencionais | Força |');
  console.log('|---|---|---|---|---|---|');
  linha('Todos', ok);
  const grupos = (campo) => { const g = {}; for (const v of ok) (g[v.ficha?.[campo] ?? 'sem ficha'] ||= []).push(v); return g; };
  for (const [k, g] of Object.entries(grupos('sistema'))) linha('Sistema ' + k, g);
  for (const [k, g] of Object.entries(grupos('estrutura'))) linha('Estrutura: ' + k, g);
  console.log('\n"observação" = menos de 10 vídeos. Não muda regra nenhuma.');
} else {
  console.log('Uso:\n  node ferramentas/metricas.mjs importar "<Dados da tabela.csv>" --data AAAA-MM-DD\n  node ferramentas/metricas.mjs relatorio');
}
