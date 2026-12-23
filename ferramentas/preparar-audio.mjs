// Prepara a narração antes do storyboard: encurta pausas longas e nivela o volume em -14 LUFS.
//
//   node ferramentas/preparar-audio.mjs producao/<slug>/narracao-original.mp3 producao/<slug>/narracao.mp3
//     --max-pausa 0.6        maior pausa permitida, em segundos
//     --manter 12.3,40.1     instantes de pausas que ficam inteiras (a pausa antes da virada)
//
// O original nunca é sobrescrito.
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const [, , entrada, saida] = process.argv;
if (!entrada || !saida || saida.startsWith('--')) { console.log('Uso: node ferramentas/preparar-audio.mjs <original.mp3> <saida.mp3> [--max-pausa 0.6] [--manter 12.3,40.1]'); process.exit(1); }
if (path.resolve(entrada) === path.resolve(saida)) { console.error('A saída não pode ser o próprio original.'); process.exit(1); }
if (!fs.existsSync(entrada)) { console.error('Não achei ' + entrada); process.exit(1); }

const MAX = +arg('max-pausa', '0.6');
const MANTER = arg('manter', '').split(',').filter(Boolean).map(Number);
const ff = (a) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...a], { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status !== 0) { console.error(r.error?.message ?? r.stderr.slice(-800)); process.exit(1); } return r.stderr; };
const dur = (f) => +spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }).stdout;

const total = dur(entrada);
const log = ff(['-i', entrada, '-af', `silencedetect=noise=-32dB:d=${Math.min(MAX, 0.25)}`, '-f', 'null', '-']);
const ini = [...log.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Math.max(0, +m[1]));
const fim = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
const cortes = [];
ini.forEach((a, i) => {
  const b = fim[i] ?? total;
  const noFim = b >= total - 0.05, noInicio = a <= 0.02;
  const limite = noInicio ? 0.05 : noFim ? 0.3 : MAX;
  if (b - a <= limite + 0.02) return;
  if (!noFim && !noInicio && MANTER.some((t) => t >= a - 0.1 && t <= b + 0.1)) { console.log(`mantida  ${a.toFixed(2)}s (${(b - a).toFixed(2)}s)`); return; }
  // tira o miolo da pausa e deixa a respiração das duas pontas
  const [x, y] = noInicio ? [a, b - limite] : noFim ? [a + limite, b + 1] : [a + limite / 2, b - limite / 2];
  cortes.push([x, y]);
  console.log(`encurtada ${a.toFixed(2)}s: ${(b - a).toFixed(2)}s -> ${limite.toFixed(2)}s`);
});
const corta = cortes.length ? `aselect='not(${cortes.map(([x, y]) => `between(t,${x.toFixed(3)},${y.toFixed(3)})`).join('+')})',asetpts=N/SR/TB,` : '';
const alvo = 'I=-14:TP=-1.5:LRA=11';
const m = JSON.parse(ff(['-i', entrada, '-af', `${corta}loudnorm=${alvo}:print_format=json`, '-f', 'null', '-']).match(/\{[\s\S]*?\}/g).at(-1));
ff(['-y', '-i', entrada, '-af', `${corta}loudnorm=${alvo}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`, '-ar', '44100', '-b:a', '192k', saida]);
console.log(`\nDuração ${total.toFixed(1)}s -> ${dur(saida).toFixed(1)}s | volume ${m.input_i} -> alvo -14 LUFS`);
console.log('Ouça antes de seguir. Se uma pausa cortada fazia falta, rode de novo com --manter e o segundo dela.');
