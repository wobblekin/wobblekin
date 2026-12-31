import { STYLES } from '../lib/index.ts';
import type { StyleId } from '../lib/index.ts';
import { MOVING, moving, roaming } from '../lib/moving.ts';
import type { MovingFormat } from '../lib/moving.ts';
import { playsOf as ownOf } from '../lib/pets/can.ts';
import { PLAYS, SOLIDS, chase, hold, mount, pack, petOf, solidArt, suits } from '../lib/solid/index.ts';
import type { Chaser, Play, Solid, SolidId, SolidOptions } from '../lib/solid/index.ts';
import type { MotionId } from '../lib/types.ts';
import { nameOf, onStill } from './life.ts';
import './threads.ts';
import { copy } from './ui.ts';

// The 3D styles on this site: a canvas where a flat style has an SVG.

export type AnyStyle = StyleId | SolidId;
export const isSolid = (s: string): s is SolidId => s in SOLIDS;
export const solidList = (Object.keys(SOLIDS) as SolidId[]).map((s) => [s, SOLIDS[s].label] as const);
export const labelOf = (s: AnyStyle) => (isSolid(s) ? `${SOLIDS[s].label} 3D` : STYLES[s].label);
/** Only the animals have fur. The other drawings are shown as toys in that style. */
export const lookFor = (id: string, look: SolidId): SolidId => (look === 'fluffy' && !petOf(id) ? 'toy' : look);
export const looksFor = (id: string) => solidList.filter(([s]) => lookFor(id, s) === s);
onStill(hold);

/** What can be changed about a drawing in 3D. `move` is how all of it moves. */
export type SolidChoice = Partial<Omit<SolidOptions, 'art' | 'look'>> & { move?: MotionId };
/** Put a drawing in 3D into an element, in place of what was there. */
export function solid(host: Element, id: string, look: SolidId, options: SolidChoice = {}): Solid {
  const { move, ...rest } = options;
  const canvas = document.createElement('canvas');
  canvas.className = 'solid';
  canvas.setAttribute('aria-hidden', 'true');
  const art = solidArt(id, move);
  canvas.style.aspectRatio = `${art.size} / ${art.tall ?? art.size}`;
  host.replaceChildren(canvas);
  return mount(canvas, { art, look: lookFor(id, look), ...rest });
}

/** What a drawing can be asked for: only birds fly. */
export const playsOf = (id: string) => Object.entries(PLAYS).filter(([play]) => suits(play as Play, ownOf(petOf(id)))).map(([play, [, label]]) => [play as Play, label] as const);

/** How a drawing that follows the pointer is made: its height, and whatever was changed about it. */
export type ChaseChoice = Omit<SolidChoice, 'follow'> & { size: number };
let runner: Chaser | null = null;
/** Let a drawing run after the pointer on this page. There is only ever one. */
export function release(id: string, look: SolidId, { move, ...options }: ChaseChoice) {
  recall();
  runner = chase({ art: solidArt(id, move), look, ...options });
}
/** Ask the one that is running about for something. */
export const tell = (what: Play) => runner?.play(what);
export function recall() {
  runner?.stop();
  runner = null;
}
export async function chaseCode(format: MovingFormat, id: string, look: SolidId, { move, ...options }: ChaseChoice, short = false) {
  const { default: text } = await (petOf(id) ? import('virtual:engine/chase-fluffy') : import('virtual:engine/chase'));
  const list = Object.entries({ look, ...options }).map(([k, v]) => `${k}: ${JSON.stringify(v)}`);
  return roaming(format, {
    id: `${id}-follows`, engine: short ? `/* the 3D engine, ${Math.round(text.length / 1024)} KB, is in the copy */` : text,
    options: `{ ${[...list, `art: ${short ? '{ /* the drawing */ }' : JSON.stringify(pack(solidArt(id, move)))}`].join(', ')} }`,
  });
}
export const copyChase = async (id: string, look: SolidId, format: MovingFormat, options: ChaseChoice) =>
  copy(await chaseCode(format, id, look, options), `Copied ${nameOf(id)}, following the pointer, as ${MOVING[format]}`);

const engines: { plain?: Promise<string>; fluffy?: Promise<string> } = {};
/** Fetched when someone shows interest, so that the click itself can copy. */
export const solidEngine = (id = '') =>
  petOf(id) ? (engines.fluffy ??= import('virtual:engine/solid-fluffy').then((m) => m.default)) : (engines.plain ??= import('virtual:engine/solid').then((m) => m.default));
export async function solidCode(format: MovingFormat, id: string, look: SolidId, { move, ...options }: SolidChoice = {}, short = false) {
  const art = solidArt(id, move);
  const text = await solidEngine(id);
  const list = Object.entries({ look, ...options }).map(([k, v]) => `${k}: ${JSON.stringify(v)}`);
  return moving(format, {
    id: `${id}-${look}`, name: nameOf(id), ratio: (art.tall ?? art.size) / art.size, width: art.tall ? '100%' : '24rem',
    engine: short ? `/* the 3D engine, ${Math.round(text.length / 1024)} KB, is in the copy */` : text,
    options: `{ ${[...list, `art: ${short ? '{ /* the drawing */ }' : JSON.stringify(pack(art))}`].join(', ')} }`,
  });
}
export const copySolid = async (id: string, look: SolidId, format: MovingFormat = 'html', options: SolidChoice = {}) =>
  copy(await solidCode(format, id, look, options), `Copied ${nameOf(id)} in ${labelOf(look)} as ${MOVING[format]}`);
