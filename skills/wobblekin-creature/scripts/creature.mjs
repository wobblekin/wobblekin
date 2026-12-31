#!/usr/bin/env node
// Makes 3D creatures for websites out of a page of JSON. Needs Node 18 or newer, and Chrome or Chromium for the pictures.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { WEAR, artOf, bodyOf, entry, form, library, make, moving, roaming, stands } from './engine/core.mjs';

const HELP = `Usage: node creature.mjs <command>

  list                          the 80 creatures to start from
  show <id> [field ...]         one of them as JSON, or only some of its fields
  check <file.json>             is it written correctly, and does it hold together
  preview <file.json>           check it, then take pictures from all sides
      --out <file.png>          default: beside the JSON
      --live                    also write an HTML page where it moves
  export <file.json>            check it, then write the component
      --format react|vue|html   default: react
      --out <file>              default: named after the creature, in this folder
      --follow                  it runs after the mouse over the whole page
      --size <px>               how tall it is when it follows, default 96
      --width <css>             how wide it is in its place, default 24rem
  share <file.json>             ask for it to be shown on wobblekin.hritikkumar.me/community
      --by <name>               who made it: their name on GitHub
      --about <text>            one sentence about it, if you like
      --print                   write the address of the form instead of opening it
                                Nothing is sent: that is for the person to do, on GitHub.

  Both preview and export take --look: fluffy (default), clay, comic, toy, plush, balloon, paper, brick or sketch.
`;
const LOOKS = ['fluffy', 'clay', 'comic', 'toy', 'plush', 'balloon', 'paper', 'brick', 'sketch'];
const fail = (text) => { console.error(text); process.exit(1); };
const engine = (name) => readFileSync(new URL(`./engine/${name}.js`, import.meta.url), 'utf8');
const inScript = (text) => text.replaceAll('</script', '<\\/script');

function read(file, more = {}, judge = make) {
  if (!file) fail('Which file? For example: node creature.mjs check red-panda.json');
  let spec;
  try { spec = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { fail(`${file}: ${e.code === 'ENOENT' ? 'there is no such file' : `not valid JSON: ${e.message}`}`); }
  if (spec && typeof spec === 'object') spec = { ...spec, ...more };
  const made = judge(spec);
  for (const w of made.warnings) console.log(`warning  ${w}`);
  for (const e of made.errors) console.error(`error    ${e}`);
  if (!made.kind) fail(`${made.errors.length} to mend in ${file}`);
  console.log(`ok       ${spec.name}: ${made.facts.tall} high, ${made.facts.wide} wide, ${made.facts.corners} corners`);
  return { ...made, name: spec.name, spec };
}

/** Chrome, Chromium, Edge or one that Playwright or Puppeteer brought along. */
function browser() {
  if (process.env.CHROME) return process.env.CHROME;
  const { env, platform } = process;
  const known = platform === 'darwin'
    ? ['Google Chrome', 'Chromium', 'Microsoft Edge', 'Brave Browser'].flatMap((n) => ['', homedir()].map((h) => `${h}/Applications/${n}.app/Contents/MacOS/${n}`))
    : platform === 'win32'
      ? [env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean).flatMap((p) => [`${p}\\Google\\Chrome\\Application\\chrome.exe`, `${p}\\Microsoft\\Edge\\Application\\msedge.exe`, `${p}\\Chromium\\Application\\chrome.exe`])
      : (env.PATH ?? '').split(':').flatMap((p) => ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'brave-browser'].map((n) => join(p, n)));
  const found = known.find((p) => existsSync(p));
  if (found) return found;
  const caches = [join(homedir(), '.cache/ms-playwright'), join(homedir(), 'Library/Caches/ms-playwright'), join(env.LOCALAPPDATA ?? homedir(), 'ms-playwright'), join(homedir(), '.cache/puppeteer/chrome')];
  const names = new Set(['chrome', 'chrome.exe', 'Chromium', 'headless_shell', 'chrome-headless-shell', 'Google Chrome for Testing']);
  const search = (dir, deep) => {
    let list = [];
    try { list = readdirSync(dir, { withFileTypes: true }); } catch { return; }
    const here = list.find((e) => e.isFile() && names.has(e.name));
    if (here) return join(dir, here.name);
    if (deep) for (const e of list) if (e.isDirectory() && /chrom|mac|linux|win|contents|testing|^\d/i.test(e.name)) { const at = search(join(dir, e.name), deep - 1); if (at) return at; }
  };
  for (const c of caches) { const at = search(c, 6); if (at) return at; }
}
/** Opens a page without a window and gives back what it wrote into itself. */
function photograph(html) {
  const chrome = browser();
  if (!chrome) fail('No Chrome or Chromium was found for the pictures. Set CHROME to its path, or use --live and open the page yourself.');
  const work = mkdtempSync(join(tmpdir(), 'creature-'));
  let last = '';
  try {
    const file = join(work, 'sheet.html');
    writeFileSync(file, html);
    const flags = ['--headless=new', `--user-data-dir=${join(work, 'profile')}`, '--no-first-run', '--disable-extensions', '--ignore-gpu-blocklist', '--dump-dom'];
    // with the graphics card first, and without it where there is none
    for (const more of [process.platform === 'linux' ? ['--use-gl=angle', '--use-angle=vulkan', '--enable-features=Vulkan'] : [], ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'], ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']]) {
      if (more.includes('--no-sandbox') && process.getuid?.() !== 0) continue; // only root in a container needs this
      const { stdout = '', stderr = '', error } = spawnSync(chrome, [...flags, ...more, pathToFileURL(file).href], { encoding: 'utf8', maxBuffer: 1 << 28, timeout: 90_000 });
      const [, kind, text] = stdout?.match(/<pre id="(done|failed)">([^<]*)<\/pre>/) ?? [];
      if (kind === 'done') return Buffer.from(text.split(',')[1], 'base64');
      last = text || error?.message || stderr.trim().split('\n').slice(-3).join('\n') || 'it closed without a picture';
    }
  } finally {
    rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
  fail(`The pictures could not be taken with ${chrome}: ${last}`);
}

const { positionals: [command, target, ...rest], values: is } = (() => {
  try {
    return parseArgs({ allowPositionals: true, options: { out: { type: 'string' }, format: { type: 'string', default: 'react' }, look: { type: 'string', default: 'fluffy' }, size: { type: 'string', default: '96' }, width: { type: 'string', default: '24rem' }, follow: { type: 'boolean' }, by: { type: 'string' }, about: { type: 'string' }, print: { type: 'boolean' }, live: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } });
  } catch (e) { return fail(`${e.message}\n\n${HELP}`); }
})();
if (is.help || !command) { console.log(HELP); process.exit(0); }
if (!LOOKS.includes(is.look)) fail(`There is no look called ${is.look}. There is ${LOOKS.join(', ')}`);
const save = (file, data) => { mkdirSync(dirname(resolve(file)), { recursive: true }); writeFileSync(file, data); console.log(`wrote    ${file}`); };
/** What the engine is given, as code. */
const options = (kind, more = {}) => JSON.stringify({ look: is.look, ...more, art: artOf(kind) });

// one line for each shape, so that it can be read
const lines = (v, pad = '') => Array.isArray(v) && v.some((x) => x && typeof x === 'object') ? `[\n${v.map((x) => `${pad}  ${lines(x, `${pad}  `)}`).join(',\n')}\n${pad}]`
  : v && typeof v === 'object' && !Array.isArray(v) && Object.values(v).some((x) => x && typeof x === 'object') ? `{\n${Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => `${pad}  "${k}": ${lines(x, `${pad}  `)}`).join(',\n')}\n${pad}}` : JSON.stringify(v);
/** Shows an address to the person. True when there was something to show it with. */
const open = (url) => new Promise((done) => {
  const [by, ...args] = process.platform === 'darwin' ? ['open', url] : process.platform === 'win32' ? ['rundll32', 'url.dll,FileProtocolHandler', url] : ['xdg-open', url];
  if (by === 'xdg-open' && !process.env.DISPLAY && !process.env.WAYLAND_DISPLAY) return done(false);
  const it = spawn(by, args, { detached: true, stdio: 'ignore' });
  it.on('error', () => done(false));
  it.on('spawn', () => (it.unref(), done(true)));
});

if (command === 'list') {
  for (const group of ['animals', 'birds', 'bugs', 'sea']) console.log(`${group}\n  ${library().filter((c) => c.group === group).map((c) => `${c.id} (${c.about})`).join(', ')}\n`);
  console.log(`To wear: ${WEAR.join(', ')}`);
} else if (command === 'show') {
  const kind = bodyOf(target ?? '');
  if (!kind) fail(`There is no ${target ?? 'name'}. See: node creature.mjs list`);
  console.log(lines(rest.length ? Object.fromEntries(rest.map((k) => [k, kind[k] ?? null])) : kind));
} else if (command === 'check') read(target);
else if (command === 'preview') {
  const { kind, id, name } = read(target);
  const beside = join(dirname(target), basename(target, extname(target)));
  if (is.live) save(`${beside}.html`, `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${name}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef0f4}</style>\n${moving('html', { id, name, ratio: 1, width: 'min(90vw, 90vh)', options: options(kind, { shadow: stands(kind) }), engine: engine('show') })}`);
  const page = `<!doctype html><meta charset="utf-8"><body><script>${inScript(engine('studio'))}</script><script>
    const say = (id, text) => { const el = document.createElement('pre'); el.id = id; el.textContent = text; document.body.replaceChildren(el); };
    try { say('done', Studio.sheet(${inScript(JSON.stringify(artOf(kind)))}, ${JSON.stringify(is.look)}).toDataURL('image/png')); } catch (e) { say('failed', String(e && e.message || e)); }
  </script></body>`;
  save(is.out ?? `${beside}.png`, photograph(page));
} else if (command === 'export') {
  const { kind, id, name } = read(target);
  const end = { react: 'tsx', vue: 'vue', html: 'html' }[is.format];
  if (!end) fail('--format is react, vue or html');
  const size = Number(is.size);
  if (!(size >= 24 && size <= 600)) fail('--size is a number of pixels from 24 to 600');
  if (!/^[\w\s.%(),+*/-]+$/.test(is.width)) fail('--width is a CSS length such as 24rem, 120px or 100%');
  const called = (s) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
  const own = is.follow ? `${id}-follows` : id;
  const code = is.follow
    ? roaming(is.format, { id: own, options: options(kind, { size }), engine: engine('chase') })
    : moving(is.format, { id, name, ratio: 1, width: is.width, options: options(kind, { shadow: stands(kind) }), engine: engine('show') });
  save(is.out ?? `${end === 'html' ? own : called(own)}.${end}`, code);
} else if (command === 'share') {
  const { id, name, spec } = read(target, { ...(is.by && { by: is.by.replace(/^@/, '') }), ...(is.about && { about: is.about }) }, entry);
  const text = `${lines(spec)}\n`;
  const { full, empty } = form(id, text);
  if (!full) save(join(dirname(target), `${id}-to-share.json`), text);
  const at = full ?? empty;
  if (is.print || !(await open(at))) console.log(`open     ${at}`);
  else console.log(`opened   a form on GitHub for ${name}${full ? ', filled in' : ''}. If it did not appear, run this again with --print`);
  if (!full) console.log(`paste    the text of ${id}-to-share.json into it: the creature is too long for an address`);
  console.log('then     the person presses "Commit changes", "Propose changes" and "Create pull request". Until then nothing is sent.');
} else fail(`There is no command called ${command}.\n\n${HELP}`);
