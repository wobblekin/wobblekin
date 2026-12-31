import { gaitOf } from '../pets/can.ts';
import { Mood } from '../solid/acts.ts';
import { unpack } from '../solid/pack.ts';
import type { Packed } from '../solid/pack.ts';
import { mount } from '../solid/stage.ts';
import type { SolidId } from '../solid/looks.ts';

// A contact sheet: one creature from all sides and in a few moods, so that whoever made it can see what is wrong.

interface Shot { name: string; spin?: number; mood?: Partial<Mood>; view?: readonly [number, number, number, number] }
const QUARTER = Math.PI / 2;

function shots(art: Packed): Shot[] {
  const pet = art.pet!;
  const home = pet.turn ?? 0;
  const gait = gaitOf(pet);
  // how far the middle of its head is above the ground, and what a unit is in the picture: see groom() in stage.ts
  const middle = pet.bird ? pet.bird.high + pet.bird.head[1] : pet.critter ? pet.critter.high + (pet.critter.head?.[1] ?? 0) : ({ LOAF: 0.7, STAND: 1.05 + (pet.neck ?? 0), SLUG: 1 } as Record<string, number>)[pet.rest ?? ''] ?? 1.28;
  const unit = (art.size * 0.88) / Math.max(pet.tall, pet.wide ?? 1.9);
  const zoom = unit * (pet.bird?.neck ? 1.3 : 1.75);
  return [
    { name: 'as it rests' },
    { name: 'face', view: [art.size / 2 - zoom / 2, art.size * 0.945 - unit * middle - zoom * 0.52, zoom, zoom], spin: home * 0.4 },
    { name: 'half turned', spin: home + 0.8 },
    { name: 'side', spin: home + QUARTER },
    { name: 'back', spin: home + Math.PI },
    gait === 'swim' ? { name: 'swims', spin: home + 0.6, mood: { air: 1, aloft: true, phase: 1 } }
      : gait === 'fly' || gait === 'hover' ? { name: 'flies', mood: { air: 1, aloft: true, flap: 0.2 } }
        : { name: 'walks', spin: home + 0.6, mood: { stride: 1, phase: 1.1, run: 0.2 } },
    { name: 'waves', mood: { play: 'wave', t: 0.45, hand: 1 } },
    { name: 'cuddles', mood: { cuddle: 1 } },
    { name: 'sleeps', mood: { sleep: 1 } },
  ];
}
/** The first two are large, the others stand in a row under them. */
export function sheet(art: Packed, look: SolidId = 'fluffy', background = '#eef0f4', cell = 380): HTMLCanvasElement {
  const list = shots(art);
  const out = document.createElement('canvas');
  const size = (cell * 4) / (list.length - 2);
  [out.width, out.height] = [cell * 4, Math.round(cell * 2 + size)];
  const c = out.getContext('2d')!;
  c.fillStyle = background;
  c.fillRect(0, 0, out.width, out.height);
  list.forEach(({ name, spin = 0, mood, view }, i) => {
    const [x, y, s] = i < 2 ? [i * 2 * cell, 0, cell * 2] : [(i - 2) * size, cell * 2, size];
    const it = mount(document.createElement('canvas'), { art: unpack(art), look, motion: true, shadow: false, ...(view ? { view } : {}) });
    // set() lays whatever it is given over the figure
    it.set({ spin, mood: Object.assign(new Mood(), { clock: 2.2 }, mood) } as object);
    const picture = it.still(Math.max(480, Math.round(s))); // small ones would wait for a body with fewer corners
    it.stop();
    if (!picture) throw new Error('nothing was drawn: this browser has no WebGL 2');
    c.imageSmoothingQuality = 'high';
    c.drawImage(picture, x, y, s, s);
    c.fillStyle = '#5b6070';
    c.font = `500 ${i < 2 ? 22 : 16}px system-ui, sans-serif`;
    c.fillText(name, x + 14, y + (i < 2 ? 32 : 22));
  });
  return out;
}
