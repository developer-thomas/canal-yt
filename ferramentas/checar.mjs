// Confere o MP4 pronto. Sai com código 1 se algo reprovar.
//
//   node ferramentas/checar.mjs producao/<slug>/out/fatonauta-<slug>.mp4 [--logo]
//
// --logo: o vídeo termina no cartão da logo, junto com a chamada “Segue o Fatonauta”.
//
// REPROVA = corrigir e exportar de novo. AVISO = olhar e decidir.
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';

const v = process.argv[2];
if (!v || !fs.existsSync(v)) { console.log('Uso: node ferramentas/checar.mjs <video.mp4>'); process.exit(1); }
const run = (b, a) => { const r = spawnSync(b, a, { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.error) { console.error(r.error.message); process.exit(1); } return r; };
const ff = (a) => run('ffmpeg', ['-hide_banner', '-nostats', ...a]).stderr;
const info = JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', v]).stdout);
const s = info.streams.find((x) => x.codec_type === 'video'), dur = +info.format.duration;
const res = [];
const p = (ok, nome, txt, grave = true) => res.push([ok ? 'ok' : grave ? 'REPROVA' : 'AVISO', nome, txt]);

p(s.width === 1080 && s.height === 1920, 'Tamanho', `${s.width}x${s.height}`);
const [a, b] = s.avg_frame_rate.split('/').map(Number);
p(Math.abs(a / b - 30) < 0.05, 'Quadros por segundo', (a / b).toFixed(2));
p(dur >= 25 && dur <= 60, 'Duração', `${dur.toFixed(1)}s (de 25 a 60)`);

const luz = (t) => +(ff(['-ss', String(t), '-i', v, '-frames:v', '1', '-vf', 'signalstats,metadata=print', '-f', 'null', '-']).match(/YAVG=([\d.]+)/)?.[1] ?? 0);
const y0 = luz(0);
p(y0 > 18, 'Quadro zero', y0 > 18 ? `brilho ${y0.toFixed(0)}` : `preto ou quase (brilho ${y0.toFixed(0)}): tire o fade de abertura`);
if (y0 > 18 && y0 < 45) p(false, 'Quadro zero escuro', 'veja se o assunto é reconhecível no celular', false);

const pretos = [...ff(['-i', v, '-vf', 'blackdetect=d=0.25:pic_th=0.85:pix_th=0.12', '-an', '-f', 'null', '-']).matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
const cartao = pretos.find(([, f]) => f > dur - 0.3);
// Espaço é escuro de verdade. Só reprova se, além de escura, a imagem estiver parada (cartão) ou sumir (fade).
const parado = /freeze_start/.test(ff(['-ss', String(Math.max(0, dur - 1.6)), '-i', v, '-vf', 'freezedetect=n=-50dB:d=0.8', '-an', '-f', 'null', '-'])) || luz(Math.max(0, dur - 0.15)) < 18;
if (process.argv.includes('--logo')) p(true, 'Final', 'cartão da logo: confira em ultimo.jpg e ouvindo a chamada');
else if (cartao && parado) p(false, 'Final', `tela escura e parada até o fim: parece cartão de logo ou fade`);
else if (cartao) p(false, 'Final escuro', 'confira em ultimo.jpg se ainda é imagem do fato', false);
else p(true, 'Final', 'imagem do fato até o fim');

if (!info.streams.some((x) => x.codec_type === 'audio')) { console.log('REPROVA  Sem áudio: este arquivo é uma etapa intermediária?'); process.exit(1); }
const l = ff(['-i', v, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']);
const lufs = +(l.match(/Integrated loudness:[\s\S]*?I:\s+(-?[\d.]+)/)?.[1] ?? NaN), pico = +(l.match(/True peak:[\s\S]*?Peak:\s+(-?[\d.]+|-inf)/)?.[1] ?? NaN);
p(lufs >= -15 && lufs <= -13, 'Volume', `${lufs} LUFS (de -15 a -13)`);
p(pico <= -0.9, 'Pico', `${pico} dBTP`, false);

const sil = ff(['-i', v, '-vn', '-af', 'silencedetect=noise=-32dB:d=0.25', '-f', 'null', '-']);
const si = [...sil.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Math.max(0, +m[1])), sf = [...sil.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
const pausas = si.map((x, i) => [x, sf[i] ?? dur]);
const longas = pausas.filter(([x, y]) => y - x > 0.7 && y < dur - 0.05);
p(!longas.length, 'Pausas longas', longas.length ? longas.map(([x, y]) => `${x.toFixed(1)}s (${(y - x).toFixed(1)}s)`).join(', ') + ': cada uma cria expectativa?' : 'nenhuma acima de 0,7s', false);
const ult = pausas.at(-1), rabo = ult && ult[1] >= dur - 0.05 ? dur - ult[0] : 0;
p(rabo <= 1, 'Sobra no fim', `${rabo.toFixed(1)}s depois da última palavra`);

const dir = path.join(path.dirname(v), '..', 'check');
fs.mkdirSync(dir, { recursive: true });
for (const [n, t] of [['quadro-zero', 0], ['aos-2s', 2], ['ultimo', Math.max(0, dur - 0.2)]]) ff(['-y', '-ss', String(t), '-i', v, '-frames:v', '1', '-q:v', '3', path.join(dir, n + '.jpg')]);

for (const [st, n, t] of res) console.log(st.padEnd(8), n.padEnd(20), t);
console.log(`\nOlhe check/quadro-zero.jpg, aos-2s.jpg e ultimo.jpg: o assunto está claro e em ação?`);
process.exit(res.some((r) => r[0] === 'REPROVA') ? 1 : 0);
