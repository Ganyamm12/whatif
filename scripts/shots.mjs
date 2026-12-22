// Fast stills: bundle once, then render many frames in parallel.
// node scripts/shots.mjs <Comp> <outDir> <scale> frame,frame,...   (REUSE=1 keeps the last bundle)
import {execSync} from 'child_process';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const [, , id, out, scale, list] = process.argv;
const exe = '/opt/pw-browsers/chromium_headless_shell';
const browserExecutable = fs.existsSync(exe) && fs.statSync(exe).isFile() ? exe : (fs.readFileSync('remotion.config.ts', 'utf8').match(/\/opt\/pw-browsers[^'"`]*/) ?? [exe])[0];
const serveUrl = '/tmp/frank-bundle';
if (!process.env.REUSE) execSync(`npx remotion bundle src/frank/index.tsx --out-dir ${serveUrl} --log=error`, {stdio: 'inherit'});
const browser = await openBrowser('chrome', {browserExecutable});
const opts = {serveUrl, puppeteerInstance: browser, browserExecutable, logLevel: 'error'};
const composition = await selectComposition({...opts, id});
// "all@0.5" = one frame per shot, half way through it; "3,7@0.8" = only those shots.
let frames;
if (list.includes('@')) {
  const [which, at] = list.split('@');
  const cuts = composition.props.cuts;
  fs.writeFileSync('/tmp/frank-cuts.json', JSON.stringify({cuts, frames: composition.durationInFrames}));
  const idx = which === 'all' ? cuts.map((_, k) => k) : which.split(',').map(Number);
  frames = idx.map((k) => Math.round((cuts[k] + ((cuts[k + 1] ?? composition.durationInFrames / 30) - cuts[k]) * Number(at)) * 30));
} else frames = list.split(',').map(Number);
fs.mkdirSync(out, {recursive: true});
let i = 0;
await Promise.all([0, 1, 2, 3].map(async () => {
  while (i < frames.length) {
    const n = i++;
    try { await renderStill({...opts, composition, frame: frames[n], output: `${out}/${String(n).padStart(3, '0')}.png`, scale: Number(scale)}); }
    catch (e) { console.log('FRAME', frames[n], String(e.message).slice(0, 300)); }
  }
}));
await browser.close({silent: true});
