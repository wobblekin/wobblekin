// Takes the pictures that the pages for search and the link previews use: every section, creature and type of drawing, 1200 by 630.
// `stills` takes the small creatures one by one, on nothing, 480 by 480: the pages and the home page show these until the live ones are ready.
// `portraits` takes the large creatures, 1600 by 1000 and 480 by 320: these stand in until the live ones are built.
// node scripts/shots.ts [id ...]   Needs Chrome or Chromium: set CHROME to its path if it has another name.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { BEASTS } from '../src/lib/beasts/index.ts';
import { characters, draw } from '../src/lib/index.ts';
import { moving } from '../src/lib/moving.ts';
import { build, sections, toHtml } from '../src/sections/index.ts';
import { engine } from './engine.ts';
import { pack, solidArt } from '../src/lib/solid/index.ts';
import { HERDS, herdStill, isHerd } from '../src/site/creatures.ts';
import { tint } from '../src/site/tints.ts';
import { guests, herdPreview, sizes } from './pages/site.ts';
import { DRAWINGS, HERD_WORDS } from './pages/words.ts';

const [W, H] = [1200, 630];
const only = process.argv.slice(2);
const out = new URL('../public/shots/', import.meta.url);
const work = mkdtempSync(join(tmpdir(), 'shots-'));
mkdirSync(out, { recursive: true });

type Reply = { id?: number; result?: Record<string, unknown>; error?: { message: string } };
async function connect(url: string) {
  const socket = new WebSocket(url);
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
  const open = new Map<number, (r: Reply) => void>();
  let n = 0;
  socket.onmessage = (m) => { const r = JSON.parse(m.data as string) as Reply; if (r.id) open.get(r.id)?.(r); };
  return (method: string, params: object = {}) => new Promise<Record<string, unknown>>((done, fail) => {
    open.set(++n, (r) => (r.error ? fail(new Error(`${method}: ${r.error.message}`)) : done(r.result!)));
    socket.send(JSON.stringify({ id: n, method, params }));
  });
}
const chrome = spawn(process.env.CHROME ?? 'google-chrome', ['--headless=new', `--user-data-dir=${work}/profile`, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', '--remote-debugging-port=0', '--use-gl=angle', '--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
const portFile = join(work, 'profile/DevToolsActivePort');
while (!existsSync(portFile) || !readFileSync(portFile, 'utf8').includes('\n')) await wait(100);
const [port, path] = readFileSync(portFile, 'utf8').split('\n');
const browser = await connect(`ws://127.0.0.1:${port}${path}`);

interface Job { id: string; html: string; height: number; settle: number }
const page = (body: string, css = '') => `<!doctype html><meta charset="utf-8"><style>body{margin:0;min-height:100vh;display:grid;align-content:center}${css}</style>${body}`;
const jobs: Job[] = [];
for (const s of sections) jobs.push({ id: s.id, html: page(toHtml(build(s.id), s.creature ? (await engine(s.creature.id)).code : ''), `body{background:${s.palette.bg}}`), height: s.height, settle: s.creature ? 4500 : 2200 });
for (const b of BEASTS) jobs.push({ id: `creature-${b.id}`, html: page(moving('html', { id: b.id, name: b.name, ratio: H / W, width: '100%', options: '{}', engine: (await engine(b.id)).code }), 'body{background:#111}canvas{width:100vw!important;height:100vh!important;aspect-ratio:auto!important}'), height: 756, settle: 4500 });
const fluffy = (await engine('solid-fluffy')).code;
for (const h of HERDS) jobs.push({ id: `herd-${HERD_WORDS[h][0]}`, html: page(herdPreview(h, fluffy), `body{background:${tint(h)}}`), height: 756, settle: 14000 });
jobs.push({
  id: 'community', height: H, settle: 9000,
  html: page(`${guests().slice(0, 10).map(() => '<canvas></canvas>').join('')}<script>${fluffy.replaceAll('</script', '<\\/script')}\nconst cast = [${guests().slice(0, 10).map((g) => g.options).join(',')}];document.querySelectorAll('canvas').forEach((c, i) => Wobblekin.show(c, cast[i]));</script>`,
    'body{background:oklch(95.2% .036 55);display:flex;flex-wrap:wrap;align-content:center;justify-content:center;box-sizing:border-box;padding:10px 60px}canvas{display:block;width:300px;height:300px}'),
});
const SOFT = ['#dcebff', '#ffe9d1', '#e0f3dd', '#ffe1e6', '#ece4ff', '#fff2c2'];
Object.entries(DRAWINGS).forEach(([type, [slug]], i) => {
  const all = characters.filter((c) => c.group === type);
  const wide = all.every((c) => c.tall);
  jobs.push({
    id: `type-${slug}`, height: H, settle: 700,
    html: page(all.slice(0, wide ? 1 : 10).map((c) => draw(c.id, { style: 'sticker' })).join(''), wide
      ? `body{background:${SOFT[i % 6]};align-content:end}svg{display:block;width:100%;height:auto}`
      : `body{background:${SOFT[i % 6]};box-sizing:border-box;padding:40px 60px;grid-template-columns:repeat(5,1fr);gap:44px 36px;align-items:center}svg{display:block;width:100%;height:auto}`),
  });
});
/** The sections in one picture, and the creatures in another: a name beside six of them. They need the other pictures, so they come last. */
const wall = ['hero-wallet', 'signin-peek', 'hero-rails', 'footer-night', 'lost-404', 'pricing-sizes'].map((id) => `<img src="${new URL(`${id}.jpg`, out).href}">`).join('');
const components: Job = {
  id: 'components', height: H, settle: 900,
  html: page(`<div><h1>Wobblekin</h1><p>A component library you can pick up and play with</p></div><section>${wall}</section>`, `
    body{background:#fafafa;color:#171717;grid-template-columns:470px 1fr;align-items:center;font:500 34px/1.25 'Instrument Sans',system-ui,sans-serif;letter-spacing:-.02em;height:100vh;overflow:hidden}
    div{padding-left:64px}h1{margin:0 0 18px;font-size:76px;font-weight:700;letter-spacing:-.045em;line-height:1}p{margin:0;color:#6b6b6b;max-width:12em}
    section{display:grid;grid-template-columns:repeat(2,440px);gap:18px;rotate:-7deg;translate:60px 0}img{display:block;width:440px;height:231px;border-radius:18px}
    @font-face{font-family:'Instrument Sans';src:url('${new URL('../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wdth-normal.woff2', import.meta.url).href}');font-weight:400 700}`),
};

const friends = ['cat', 'octopus', 'hummingbird', 'red-panda', 'penguin', 'fox'].map((id) => `<img src="${new URL(`../public/${herdStill(id)}`, import.meta.url).href}" style="background:${tint(characters.find((c) => c.id === id)!.group)}">`).join('');
const home: Job = {
  id: 'home', height: H, settle: 900,
  html: components.html.replace('A component library you can pick up and play with', 'Live 3D creatures for your website').replace(wall, friends).replace('</style>', 'section{grid-template-columns:repeat(3,270px)}img{width:270px;height:270px}</style>'),
};
const last = [components, home];

/** The small creatures, a few at a time on each page: an engine draws one after the other. */
async function stills(ids: string[]) {
  const file = join(work, `stills-${ids[0]}.html`);
  writeFileSync(file, `<!doctype html><meta charset="utf-8"><script>Math.random = () => 0.3;\n${fluffy}\nconst cast = {${ids.map((id) => `"${id}": ${JSON.stringify(pack(solidArt(id)))}`).join(',')}};
    const still = (id) => { const it = Wobblekin.show(document.createElement('canvas'), { look: 'fluffy', art: cast[id], motion: false }); const out = it.still(480); it.stop(); return out && out.toDataURL('image/webp', 0.86); };</script>`);
  const { targetId } = await browser('Target.createTarget', { url: `file://${file}`, newWindow: true });
  const tab = await connect(`ws://127.0.0.1:${port}/devtools/page/${targetId as string}`);
  await wait(500);
  for (const id of ids) {
    const { result } = await tab('Runtime.evaluate', { expression: `still('${id}')`, returnByValue: true });
    const { value } = result as { value?: string };
    if (!value?.startsWith('data:image/webp')) throw new Error(`${id} was not drawn: is there WebGL 2?`);
    writeFileSync(new URL(`../public/${herdStill(id)}`, import.meta.url), Buffer.from(value.split(',')[1], 'base64'));
  }
  await browser('Target.closeTarget', { targetId });
}

/** A large creature in front of its own backdrop. */
async function portrait(job: Job) {
  const file = join(work, `portrait-${job.id}.html`);
  writeFileSync(file, job.html);
  const { targetId } = await browser('Target.createTarget', { url: 'about:blank', newWindow: true });
  const tab = await connect(`ws://127.0.0.1:${port}/devtools/page/${targetId as string}`);
  await tab('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false });
  await tab('Page.navigate', { url: `file://${file}` });
  await wait(9000);
  const name = job.id.replace('creature-', '');
  for (const [to, clip] of [[`${name}.webp`, { x: 0, y: 0, width: 1600, height: 1000, scale: 1 }], [`${name}-small.webp`, { x: 50, y: 0, width: 1500, height: 1000, scale: 0.32 }]] as const) {
    const { data } = await tab('Page.captureScreenshot', { format: 'webp', quality: 82, clip });
    writeFileSync(new URL(`../public/creatures/${to}`, import.meta.url), Buffer.from(data as string, 'base64'));
  }
  await browser('Target.closeTarget', { targetId });
}

const taken = sizes();
async function take(job: Job) {
  const file = join(work, `${job.id}.html`);
  writeFileSync(file, job.html);
  const { targetId } = await browser('Target.createTarget', { url: 'about:blank', newWindow: true });
  const tab = await connect(`ws://127.0.0.1:${port}/devtools/page/${targetId as string}`);
  const ask = async (expression: string) => ((await tab('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result as { value: number }).value;
  // as wide as a laptop, or wider for a tall section, so that all of it fits: some grow again when they get wider
  let height = job.id.startsWith('type-') || job.id === 'community' || last.includes(job) ? H : Math.max(756, job.height);
  const size = async () => tab('Emulation.setDeviceMetricsOverride', { width: Math.round((height * W) / H), height, deviceScaleFactor: 1, mobile: false });
  await size();
  await tab('Page.navigate', { url: `file://${file}` });
  await wait(500);
  await ask('document.fonts.ready.then(() => 1)');
  for (let i = 0; i < 4; i++) {
    const needs = await ask('document.documentElement.scrollHeight');
    if (needs <= height) break;
    height = Math.min(needs, 1300);
    await size();
    await wait(150);
  }
  await wait(job.settle);
  const width = Math.round((height * W) / H);
  const clip = { x: 0, y: 0, width, height };
  for (const [format, name, wide, quality] of [['jpeg', `${job.id}.jpg`, W, 82], ['webp', `${job.id}-800.webp`, 800, 78]] as const) {
    if (last.includes(job) && format === 'webp') continue;
    const { data } = await tab('Page.captureScreenshot', { format, quality, clip: { ...clip, scale: wide / width } });
    writeFileSync(new URL(name, out), Buffer.from(data as string, 'base64'));
  }
  if (sections.some((s) => s.id === job.id) || /^(creature|herd)-/.test(job.id)) taken[job.id] = [width, height];
  await browser('Target.closeTarget', { targetId });
}
if (!only.length || only.includes('stills')) {
  mkdirSync(new URL('../public/creatures/fluffy/', import.meta.url), { recursive: true });
  const all = characters.filter((c) => isHerd(c.group)).map((c) => c.id);
  await Promise.all([0, 1, 2, 3].map((n) => stills(all.filter((_, i) => i % 4 === n))));
}
if (!only.length || only.includes('portraits')) {
  const large = jobs.filter((j) => j.id.startsWith('creature-'));
  await Promise.all([0, 1, 2].map(async (n) => { for (const j of large.filter((_, i) => i % 3 === n)) await portrait(j); }));
}
const queue = jobs.filter((j) => !only.length || only.includes(j.id));
await Promise.all(Array.from({ length: 6 }, async () => { for (let job = queue.shift(); job; job = queue.shift()) await take(job); }));
for (const job of last) if (!only.length || only.includes(job.id)) await take(job);
writeFileSync(new URL('sizes.json', out), `{\n${Object.entries(taken).sort(([a], [b]) => (a < b ? -1 : 1)).map(([id, s]) => `  "${id}": [${s.join(', ')}]`).join(',\n')}\n}\n`);
chrome.kill();
await wait(400);
rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
process.exit(0);
