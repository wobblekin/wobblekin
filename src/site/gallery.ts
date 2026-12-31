// The page with everybody's creatures. Each is a small file (scripts/pages/site.ts): it is fetched when it comes near the screen, and the code to copy is made here.
import { MOVING, moving } from '../lib/moving.ts';
import type { MovingFormat } from '../lib/moving.ts';
import { mount, unpack } from '../lib/solid/index.ts';
import type { SolidId } from '../lib/solid/index.ts';
import type { Packed } from '../lib/solid/pack.ts';
import './threads.ts';
import { $, choices, copy, say, whenNear } from './ui.ts';

const files = new Map<string, Promise<string>>();
const file = (id: string) => {
  if (!files.has(id)) files.set(id, fetch(`/code/community/${id}.json`).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status))))));
  return files.get(id)!;
};
for (const canvas of document.querySelectorAll<HTMLCanvasElement>('#guests canvas')) whenNear(canvas, async () => {
  const text = await file(canvas.closest('li')!.id).catch(() => null);
  if (!text) return;
  const { art, ...options } = JSON.parse(text) as { look: SolidId; shadow: boolean; art: Packed };
  mount(canvas, { ...options, art: unpack(art) });
});

let format: MovingFormat = 'react';
choices($('format'), (['react', 'html', 'vue'] as const).map((f) => [f, MOVING[f]] as const), (f) => (format = f))(format);
let engine: Promise<string> | undefined;
const engineText = () => (engine ??= import('virtual:engine/solid-fluffy').then((m) => m.default));
for (const button of document.querySelectorAll<HTMLButtonElement>('#guests [data-copy]')) {
  const { copy: id, name } = button.dataset as { copy: string; name: string };
  // fetched when someone shows interest, so that the click itself can copy
  for (const type of ['pointerenter', 'focus']) button.addEventListener(type, () => void Promise.all([file(id), engineText()]).catch(() => files.delete(id)));
  button.addEventListener('click', async () => {
    const got = await Promise.all([file(id), engineText()]).catch(() => null);
    if (!got) return say('That did not load. Try again.');
    await copy(moving(format, { id, name, ratio: 1, width: '24rem', options: got[0], engine: got[1] }), `Copied ${name} as ${MOVING[format]}`);
  });
}
