// Coloca a música de fundo, baixinha, atrás da narração de um vídeo pronto.
//
//   node ferramentas/musicar.mjs <video.mp4> <musica.mp3> [--abaixo 18]
//
// --abaixo: quantos dB a música fica abaixo da voz (maior = mais baixa).
// O vídeo sem música é guardado como <video>-sem-musica.mp4, e a mistura sempre parte dele.
import fs from 'fs';
import { spawnSync } from 'child_process';

const [video, musica, ...resto] = process.argv.slice(2);
if (!video || !musica || !fs.existsSync(video) || !fs.existsSync(musica)) {
  console.log('Uso: node ferramentas/musicar.mjs <video.mp4> <musica.mp3> [--abaixo 18]');
  process.exit(1);
}
const i = resto.indexOf('--abaixo');
const abaixo = i >= 0 ? Number(resto[i + 1]) : 18;

const run = (bin, a) => {
  const r = spawnSync(bin, a, { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.error || r.status !== 0) { console.error(r.error?.message ?? r.stderr.slice(-800)); process.exit(1); }
  return r;
};
const ff = (a) => run('ffmpeg', ['-hide_banner', '-nostats', ...a]).stderr;
const volume = (x) => +ff(['-i', x, '-vn', '-af', 'ebur128', '-f', 'null', '-']).match(/Integrated loudness:[\s\S]*?I:\s+(-?[\d.]+)/)[1];
const dur = +run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).stdout;

const original = video.replace(/\.mp4$/i, '-sem-musica.mp4');
if (!fs.existsSync(original)) fs.copyFileSync(video, original);

const ganho = (volume(original) - abaixo - volume(musica)).toFixed(1);
const fimFade = Math.max(0, dur - 1.5).toFixed(2);
// -stream_loop repete a música se ela for mais curta que o vídeo
ff(['-y', '-i', original, '-stream_loop', '-1', '-i', musica, '-filter_complex',
  `[1:a]aresample=44100,atrim=0:${dur},volume=${ganho}dB,afade=t=in:d=0.3,afade=t=out:st=${fimFade}:d=1.5[m];[0:a]aresample=44100[v];[v][m]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84:level=0[a]`,
  '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', video]);
console.log(`Música ${abaixo} dB abaixo da voz (ajuste de ${ganho} dB). Sem música: ${original}`);
