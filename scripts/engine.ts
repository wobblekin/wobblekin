import { build } from 'vite';

// The 3D engines as text, small enough to travel with copied code.

const BEASTS: Record<string, string> = { phoenix: 'birds', quetzal: 'birds', dragon: 'scaled', goldfish: 'scaled', snake: 'scaled', lion: 'cats', tiger: 'cats' };
const at = (path: string) => JSON.stringify(new URL(`../src/lib/${path}`, import.meta.url).pathname);

/** What a drawing without fur needs of the furry animals: nothing. */
const BARE = 'export const GROWS = false; export const GINGER = {}; export const knead = () => false; export const prepare = () => {}; export class Groomer {}';

/** `solid` for the drawings, `chase` for a drawing that follows the pointer, or a creature. With `-fluffy` behind it, the animals with a furry body are inside. The code leaves `Wobblekin` behind, with show(canvas, options) or chase(options). `from` lists the files it was made of. */
export async function engine(id: string): Promise<{ code: string; from: string[] }> {
  const [what, fur] = id.split('-');
  const source = what === 'solid' || what === 'chase' ? `export { ${what === 'solid' ? 'show' : 'chase'} } from ${at('solid/alone.ts')};` : `
      import { ${id} } from ${at(`beasts/kinds/${BEASTS[id]}.ts`)};
      import { stage } from ${at('beasts/theatre.ts')};
      export const show = (canvas, options) => { const s = stage(canvas, options); s?.show(${id}, options.coat); return s; };`;
  const out = await build({
    configFile: false, logLevel: 'silent',
    plugins: [{
      name: 'entry',
      enforce: 'pre',
      resolveId: (k) => (k.endsWith('virtual-entry') ? '\0entry.ts' : !fur && k.endsWith('pets/groom.ts') ? '\0bare.ts' : undefined),
      load: (k) => (k === '\0entry.ts' ? source : k === '\0bare.ts' ? BARE : undefined),
    }],
    build: { write: false, minify: true, target: 'es2022', lib: { entry: 'virtual-entry', formats: ['iife'], name: 'Wobblekin' } },
  });
  const chunk = [out].flat().flatMap((o) => ('output' in o ? o.output : [])).find((o) => o.type === 'chunk')!;
  // shaders need neither their notes nor their indents
  const code = chunk.code.replace(/[ \t]*\/\/ [^\n`]*(?=\n)/g, '').replace(/\n\s+/g, '\n');
  return { code, from: chunk.moduleIds.filter((m) => m.startsWith('/')) };
}
