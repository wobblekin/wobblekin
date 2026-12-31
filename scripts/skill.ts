// Builds what the skill for coding agents carries with it: node scripts/skill.ts
// It has to run wherever the skill is copied to, with Node and nothing else, so the results are kept in git.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import { engine } from './engine.ts';

export const HOME = new URL('../skills/wobblekin-creature/', import.meta.url);
const at = (path: string) => fileURLToPath(new URL(`../src/lib/skill/${path}`, import.meta.url));
async function bundle(entry: string, format: 'es' | 'iife') {
  const out = await build({ configFile: false, logLevel: 'silent', build: { write: false, minify: true, target: 'es2022', lib: { entry: at(entry), formats: [format], name: 'Studio' } } });
  return [out].flat().flatMap((o) => ('output' in o ? o.output : [])).find((o) => o.type === 'chunk')!.code;
}
const NOTE = '/* Wobblekin, MIT licence. Built from src/lib by scripts/skill.ts: change it there. */\n';
/** Every built file of the skill, by name. */
export async function files(): Promise<Record<string, string>> {
  const [core, studio, show, chase] = await Promise.all([bundle('index.ts', 'es'), bundle('studio.ts', 'iife'), engine('solid-fluffy'), engine('chase-fluffy')]);
  return Object.fromEntries(Object.entries({ 'core.mjs': core, 'studio.js': studio, 'show.js': show.code, 'chase.js': chase.code }).map(([name, code]) => [`scripts/engine/${name}`, `${NOTE}${code.trim()}\n`]));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [name, text] of Object.entries(await files())) {
  writeFileSync(new URL(name, HOME), text);
  console.log(`${name}  ${Math.round(text.length / 1024)} KB`);
}
