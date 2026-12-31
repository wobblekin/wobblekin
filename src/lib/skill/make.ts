import { BIRDS } from '../pets/birds.ts';
import { HEAD, front, model, skullOf, starts, torsoOf } from '../pets/body.ts';
import type { Blob, Coat, Ear, Kind, Paint, Piece } from '../pets/body.ts';
import { BUGS } from '../pets/bugs.ts';
import { gaitOf } from '../pets/can.ts';
import { STRIDE } from '../pets/clay.ts';
import type { Body, V3 } from '../pets/clay.ts';
import { KINDS, spots } from '../pets/kinds.ts';
import { bones, hold, reach } from '../pets/pose.ts';
import { SEAS } from '../pets/sea.ts';
import { shape } from '../pets/shapes.ts';
import { Mood } from '../solid/acts.ts';
import { pack } from '../solid/pack.ts';
import type { Packed } from '../solid/pack.ts';
import type { Mark, Point } from '../types.ts';

// A new creature from a page of JSON: one from the library to start from, and what is different about it.
// This is what the skill for coding agents runs, so whatever can go wrong is said in words that help to mend it.

/** Spots spread over an egg, written as one line instead of thirty. */
export interface Spots { spots: number; tint: number; at: V3; size: V3; r: number; where?: 'all' | 'back' | 'top' }
type Colours = readonly (Paint | Spots)[];
type Part = 'head' | 'torso' | 'arm' | 'leg';
const PARTS: readonly Part[] = ['head', 'torso', 'arm', 'leg'];
/** A creature as it is written down. Whatever is left out is as it is in `base`; null takes it away. */
export interface Spec extends Partial<Record<Exclude<keyof Kind, 'coat' | 'face' | 'paint' | 'ears' | 'tail' | 'bird' | 'critter'>, unknown>> {
  name: string;
  base: string;
  /** Who made it, by their name on GitHub, and a few words about it: for the page with everybody's creatures. */
  by?: string;
  about?: string;
  coat?: Partial<Coat>;
  face?: Record<string, unknown>;
  ears?: Partial<Ear> | null;
  tail?: Record<string, unknown> | null;
  paint?: Partial<Record<Part, Colours>>;
  bird?: Record<string, unknown>;
  critter?: Record<string, unknown>;
  /** On top of what `base` has, and not in its place. */
  add?: { head?: Blob[]; torso?: Blob[]; more?: Piece[]; paint?: Partial<Record<Part, Colours>> };
  wear?: (keyof typeof WARDROBE)[];
}
export interface Report {
  id: string;
  kind: Kind | null;
  errors: string[];
  warnings: string[];
  facts: { tall: number; wide: number; corners: number } | null;
}

/* ── Things to wear. They have the colour `extra`. ── */

/** `top` is where the head ends, in the middle. */
const WARDROBE = {
  scarf: (): Piece => ({ bone: 'chest', step: 0.02, blobs: [['o', 0, 0.41, 0.01, 0.27, 0.062, 0.085, 0.03, 4, 0], ['s', 0.13, 0.4, 0.27, 0.17, 0.16, 0.37, 0.07, 0.085, 0.04, 4, 0]] }),
  'party-hat': (top: number): Piece => ({ bone: 'head', step: 0.016, blobs: [['s', 0, top + 0.02, 0, 0, top + 0.4, -0.03, 0.17, 0.02, 0.02, 4, 0], ['e', 0, top + 0.43, -0.03, 0.065, 0.065, 0.065, 0.02, 2, 0.05], ['o', 0, top + 0.01, 0, 0.17, 0.03, 0.03, 0.02, 2, 0.02]] }),
  crown: (top: number): Piece => ({ bone: 'head', step: 0.014, blobs: [['o', 0, top + 0.03, 0, 0.19, 0.028, 0.06, 0.02, 4, 0], ...Array.from({ length: 6 }, (_, i): Blob => {
    const [x, z] = [Math.sin((i * Math.PI) / 3) * 0.19, Math.cos((i * Math.PI) / 3) * 0.19];
    return ['s', x, top + 0.06, z, x * 1.12, top + 0.2, z * 1.12, 0.045, 0.02, 0.02, 4, 0];
  })] }),
  /** Beside the ear, on the slope of the head, so that it goes with a hat. */
  bow: (top: number): Piece => ({ bone: 'head', step: 0.013, blobs: [['e', 0.33, top - 0.06, 0.24, 0.05, 0.055, 0.055, 0.015, 4, 0], ['e', 0.45, top - 0.1, 0.23, 0.095, 0.1, 0.045, 0.02, 4, 0], ['e', 0.21, top - 0.01, 0.25, 0.095, 0.1, 0.045, 0.02, 4, 0]] }),
};
export const WEAR = Object.keys(WARDROBE);

/* ── Is it written correctly? ── */

const COAT = ['coat', 'stripe', 'light', 'bare', 'extra', 'nose', 'line', 'iris'];
const KEYS = ['name', 'base', 'by', 'about', 'coat', 'tall', 'wide', 'fur', 'skull', 'head', 'ears', 'torso', 'fat', 'limbs', 'feet', 'hoof', 'tail', 'more', 'paint', 'face', 'rest', 'neck', 'bird', 'critter', 'turn', 'add', 'wear'];
/** The numbers each shape needs before those that may be left out, and where its tint is. */
const BLOBS: Record<string, [least: number, tint: number, what: string]> = {
  e: [6, 7, 'x y z  rx ry rz  [k tint fur]'], s: [8, 9, 'x y z  x y z  r r  [k tint fur]'], o: [6, 7, 'x y z  R r  high  [k tint fur]'],
  q: [11, 10, 'x y z  rx ry rz  count long thick k tint  [fur droop front under]'], w: [10, 9, 'x y z  rx ry rz  count thick k tint  [fur front under]'],
};
const PAINTS: Record<string, [least: number, what: string]> = {
  b: [6, 'x y z  rx ry rz  [soft]'], y: [3, 'from to soft  [ragged]'], m: [5, 'half-width middle half-height gap top'], t: [5, 'z y  turn width radius'],
  ...Object.fromEntries([...'fhscr'].map((k) => [k, [6, 'u v  u v  width width  [soft]']])),
};
const isTint = (v: unknown) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 5;
const numbers = (v: unknown, n: number): v is number[] => Array.isArray(v) && v.length === n && v.every(Number.isFinite);
/** The one that was probably meant. */
export function near(word: string, among: readonly string[]): string[] {
  const parts = word.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  return among.filter((k) => parts.some((p) => p.length > 2 && (k.includes(p) || p.includes(k)))).slice(0, 4);
}
export const idOf = (name: string) => {
  const id = name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return /^\d/.test(id) ? `creature-${id}` : id;
};

function readable(spec: Spec): string[] {
  const wrong: string[] = [];
  const say = (where: string, what: string) => void wrong.push(`${where}: ${what}`);
  const known = (where: string, o: object, keys: readonly string[]) => {
    for (const k of Object.keys(o)) if (!keys.includes(k)) say(where ? `${where}.${k}` : k, `there is no such field. It takes ${keys.join(', ')}`);
  };
  const blobs = (where: string, list: unknown) => {
    if (list === null || list === undefined) return;
    if (!Array.isArray(list)) return say(where, 'should be a list of shapes');
    list.forEach((b: unknown, i) => {
      const at = `${where}[${i}]`;
      if (!Array.isArray(b) || typeof b[0] !== 'string') return say(at, 'should look like ["e", 0, 0, 0, 0.2, 0.2, 0.2]');
      const form = b[0].length === 1 ? BLOBS[b[0].toLowerCase()] : undefined;
      if (!form) return say(at, `no shape is called "${b[0]}". Use e, s, o, q or w, in capitals for both sides`);
      const n = b.slice(1);
      if (!n.every(Number.isFinite)) return say(at, 'everything after the letter should be a number');
      if (n.length < form[0]) return say(at, `"${b[0]}" needs ${form[2]}, but has only ${n.length} numbers`);
      if (n[form[1]] !== undefined && !isTint(n[form[1]])) say(at, `number ${form[1] + 1} is its tint, a whole number from 0 to 5, not ${n[form[1]]}`);
      if (/e/i.test(b[0]) && n.slice(3, 6).some((r) => r <= 0)) say(at, 'its three radii have to be above zero');
      if (/s/i.test(b[0]) && (n[6] <= 0 || n[7] <= 0)) say(at, 'both ends need some thickness');
    });
  };
  const paints = (where: string, list: unknown) => {
    if (list === undefined || list === null) return;
    if (!Array.isArray(list)) return say(where, 'should be a list of colours');
    list.forEach((p: unknown, i) => {
      const at = `${where}[${i}]`;
      if (p && typeof p === 'object' && 'spots' in p) {
        const s = p as Spots;
        known(at, s, ['spots', 'tint', 'at', 'size', 'r', 'where']);
        if (!Number.isInteger(s.spots) || s.spots < 1 || s.spots > 120) say(at, 'spots is how many, from 1 to 120');
        if (!isTint(s.tint) || !numbers(s.at, 3) || !numbers(s.size, 3) || !Number.isFinite(s.r)) say(at, 'needs a tint, at [x, y, z], size [rx, ry, rz] and r');
        if (s.where && !['all', 'back', 'top'].includes(s.where)) say(at, 'where is all, back or top');
        return;
      }
      if (!Array.isArray(p) || !isTint(p[0]) || typeof p[1] !== 'string') return say(at, 'should look like [2, "b", 0, 0, 0.3, 0.2, 0.2, 0.2]: a tint from 0 to 5, a letter, then numbers');
      const form = p[1].length === 1 ? PAINTS[p[1].toLowerCase()] : undefined;
      if (!form) return say(at, `no way to paint is called "${p[1]}". Use b, y, m, t, f, h, s, c or r`);
      const n = p.slice(2);
      if (!n.every(Number.isFinite)) say(at, 'everything after the letter should be a number');
      else if (n.length < form[0]) say(at, `"${p[1]}" needs ${form[1]}, but has only ${n.length} numbers`);
    });
  };
  const pieces = (where: string, list: unknown) => {
    if (list === undefined || list === null) return;
    if (!Array.isArray(list)) return say(where, 'should be a list of pieces');
    list.forEach((p: Piece, i) => {
      const at = `${where}[${i}]`;
      if (!p || typeof p !== 'object') return say(at, 'should look like { "bone": "head", "blobs": [...] }');
      known(at, p, ['bone', 'blobs', 'paint', 'step', 'fur']);
      if (!['head', 'chest', 'neck', 'trunk', 'wing'].includes(p.bone)) say(at, 'bone is head, chest, neck, trunk or wing');
      if (!Array.isArray(p.blobs) || !p.blobs.length) say(at, 'has no blobs');
      blobs(`${at}.blobs`, p.blobs);
      paints(`${at}.paint`, p.paint);
      if (p.step !== undefined && !(p.step >= 0.01)) say(at, 'a step below 0.01 takes too long to build');
    });
  };
  const colours = (where: string, o: unknown) => {
    if (o === undefined || o === null) return;
    known(where, o as object, PARTS);
    for (const p of PARTS) paints(`${where}.${p}`, (o as Record<Part, unknown>)[p]);
  };

  if (typeof spec.name !== 'string' || !idOf(spec.name)) say('name', 'needs a name with at least one letter from a to z');
  else if (/["<>{}&\\`]/.test(spec.name)) say('name', 'cannot have quotes, brackets or & in it');
  if (typeof spec.base !== 'string' || !Object.hasOwn(KINDS, spec.base)) {
    const like = near(String(spec.base ?? spec.name ?? ''), Object.keys(KINDS));
    say('base', `should be a creature from the library, the one with the most similar body${like.length ? `. Did you mean ${like.join(' or ')}?` : '. See `list`'}`);
  }
  if (spec.by !== undefined && !/^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(String(spec.by))) say('by', 'is a name on GitHub, without the @');
  if (spec.about !== undefined && (typeof spec.about !== 'string' || !spec.about.trim() || spec.about.length > 100 || /[<>{}\\`\n]/.test(spec.about))) say('about', 'is one plain sentence of at most 100 letters');
  known('', spec, KEYS);
  if (spec.coat) {
    known('coat', spec.coat, COAT);
    for (const [k, v] of Object.entries(spec.coat)) if (!/^#[0-9a-f]{6}$/i.test(String(v))) say(`coat.${k}`, `should be a colour with six digits such as #ff9a45, not ${JSON.stringify(v)}`);
  }
  for (const k of ['skull', 'head', 'torso'] as const) blobs(k, spec[k]);
  pieces('more', spec.more);
  colours('paint', spec.paint);
  if (spec.add) {
    known('add', spec.add, ['head', 'torso', 'more', 'paint']);
    blobs('add.head', spec.add.head);
    blobs('add.torso', spec.add.torso);
    pieces('add.more', spec.add.more);
    colours('add.paint', spec.add.paint);
  }
  if (spec.wear !== undefined && !Array.isArray(spec.wear)) say('wear', `should be a list. There is ${WEAR.join(', ')}`);
  else for (const w of spec.wear ?? []) if (!Object.hasOwn(WARDROBE, w)) say('wear', `there is no ${w}. There is ${WEAR.join(', ')}. Anything else can be made in add.more`);
  if (spec.fur !== undefined && !numbers(spec.fur, 3)) say('fur', 'is three lengths: head, body and tail');
  else if (Array.isArray(spec.fur) && spec.fur.some((v) => v < 0 || v > 0.12)) say('fur', 'is between 0 and 0.12');
  if (spec.limbs !== undefined && !numbers(spec.limbs, 2)) say('limbs', 'is two numbers: how thick the arms and the legs are');
  for (const k of ['tall', 'wide', 'fat', 'neck', 'turn'] as const) if (spec[k] !== undefined && spec[k] !== null && !Number.isFinite(spec[k])) say(k, 'should be a number');
  if (spec.feet && !['paw', 'hoof', 'foot'].includes(spec.feet as string)) say('feet', 'is paw, hoof or foot');
  if (spec.rest && !['SIT', 'PLOP', 'STAND', 'LOAF', 'SLUG'].includes(spec.rest as string)) say('rest', 'is SIT, PLOP, STAND, LOAF or SLUG');
  if (spec.ears) {
    known('ears', spec.ears, ['form', 'at', 'size', 'roll', 'yaw', 'nod', 'back', 'inner', 'tip', 'full', 'fluff', 'fur']);
    if (spec.ears.form !== undefined && ![0, 1, 2].includes(spec.ears.form)) say('ears.form', 'is 0 pointed, 1 round or 2 leaf');
    for (const k of ['at', 'size'] as const) if (spec.ears[k] !== undefined && !numbers(spec.ears[k], 3)) say(`ears.${k}`, 'is three numbers');
  }
  if (spec.tail) {
    known('tail', spec.tail, ['long', 'thick', 'tint', 'paint', 'pose']);
    if (spec.tail.thick !== undefined && !numbers(spec.tail.thick, 3)) say('tail.thick', 'is three numbers: at its root, in the middle and at its tip');
    if (spec.tail.pose !== undefined && !numbers(spec.tail.pose, 4)) say('tail.pose', 'is four numbers');
    paints('tail.paint', spec.tail.paint);
  }
  if (spec.face) {
    known('face', spec.face, ['eye', 'mouth', 'nose', 'nostrils', 'brow', 'blush', 'whiskers', 'grin', 'fangs', 'ring', 'sleepy']);
    for (const [k, n] of [['eye', 4], ['mouth', 3], ['nose', 3], ['nostrils', 4], ['brow', 3], ['blush', 3]] as const) {
      const v = spec.face[k];
      if (v !== undefined && !(v === null && (k === 'nose' || k === 'nostrils')) && !numbers(v, n)) say(`face.${k}`, `is ${n} numbers`);
    }
  }
  return wrong;
}

/* ── What it becomes ── */

const WHERE: Record<NonNullable<Spots['where']>, (p: V3) => boolean> = { all: () => true, back: (p) => p[2] < 0.1, top: (p) => p[1] > 0 };
const spread = (list: Colours): Paint[] => list.flatMap((p) => ('spots' in p ? spots(p.tint as Paint[0], p.spots, p.at, p.size, p.r, WHERE[p.where ?? 'all']) : [p]));
/** Lays one over the other. Null takes away. */
const over = <T extends object>(under: T | undefined, own: object | null | undefined): T | undefined =>
  own === null ? undefined : own === undefined ? under : (Object.fromEntries(Object.entries({ ...under, ...own }).filter(([, v]) => v !== null && v !== undefined)) as T);

/** The highest point of its head, in the middle. */
function topOf(kind: Kind) {
  const at = skullOf(kind);
  for (let y = 1.2; y > 0; y -= 0.01) if (at(0, y, 0) < 0) return y;
  return 0.5;
}
function assemble(spec: Spec): Kind {
  const base = structuredClone(KINDS[spec.base]);
  const { name: _name, base: _base, by: _by, about: _about, add, wear, ...own } = spec;
  const kind = over<Kind>(base, {
    ...own,
    coat: over(base.coat, own.coat), face: over(base.face, own.face), ears: over(base.ears, own.ears), tail: over(base.tail, own.tail),
    bird: over(base.bird, own.bird), critter: over(base.critter, own.critter), paint: over(base.paint, own.paint),
  })!;
  kind.head ??= [];
  const paint = { ...kind.paint } as Partial<Record<Part, Colours>>;
  for (const p of PARTS) {
    const list = [...(paint[p] ?? []), ...(add?.paint?.[p] ?? [])];
    if (list.length || paint[p]) paint[p] = spread(list);
  }
  if (kind.paint || Object.keys(paint).length) kind.paint = paint as Kind['paint'];
  if (kind.tail?.paint) kind.tail.paint = spread(kind.tail.paint);
  if (add?.head) kind.head = [...kind.head, ...add.head];
  if (add?.torso) kind.torso = [...(kind.torso ?? torsoOf(kind.fat)), ...add.torso];
  const more = [...(kind.more ?? []), ...(add?.more ?? []), ...(wear ?? []).map((w) => WARDROBE[w](topOf(kind)))].map((p) => (p.paint ? { ...p, paint: spread(p.paint) } : p));
  if (more.length) kind.more = more;
  return JSON.parse(JSON.stringify(kind)) as Kind;
}

/* ── Does it hold together? ── */

/** Shapes that touch none of the others, by their place in the list. */
function loose(list: readonly Blob[], ground: readonly Blob[] = []): number[] {
  const all = [...ground, ...list].map((b) => shape(b));
  // quills and lumps sit on an egg of their own, which is what has to touch
  const solid = all.map((s, i) => (/[qw]/i.test([...ground, ...list][i][0]) ? null : s[0]));
  const touch = (a: number, b: number) => {
    const [p, q] = [solid[a]!, solid[b]!];
    const low = [0, 1, 2].map((i) => Math.max(p.low[i], q.low[i]) - 0.03);
    const high = [0, 1, 2].map((i) => Math.min(p.high[i], q.high[i]) + 0.03);
    if (low.some((v, i) => v > high[i])) return false;
    const N = 12;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) for (let k = 0; k <= N; k++) {
      const [x, y, z] = [i, j, k].map((n, c) => low[c] + ((high[c] - low[c]) * n) / N);
      if (Math.max(p.at(x, y, z), q.at(x, y, z)) < 0.012) return true;
    }
    return false;
  };
  const reached = new Set<number>();
  const next = [solid.findIndex(Boolean)];
  while (next.length) {
    const a = next.pop()!;
    if (a < 0 || reached.has(a)) continue;
    reached.add(a);
    solid.forEach((s, b) => { if (s && !reached.has(b) && touch(a, b)) next.push(b); });
  }
  return solid.flatMap((s, i) => (s && !reached.has(i) && i >= ground.length ? [i - ground.length] : []));
}
/** Build it, and see how much room it takes as it sits, stands or floats. */
function measure(kind: Kind) {
  const steps = model(kind, 0.6);
  let made: Body | undefined;
  while (!made) made = steps.next().value as Body | undefined;
  const [places, bytes] = [new Float32Array(made.corners), new Uint8Array(made.corners)];
  const from = starts(kind);
  const all = bones(hold(Object.assign(new Mood(), { clock: 2.2 }), { dizzy: false, shut: 0 }, kind).stance, kind, from);
  let [tall, wide, far] = [0, 0, 0];
  for (let n = 0; n < made.count; n++) {
    const p = [0, 1, 2].map((i) => places[(n * STRIDE) / 4 + i]);
    far = Math.max(far, ...p.map(Math.abs));
    let [x, y] = [0, 0];
    for (let k = 0; k < 4; k++) {
      const [bone, share] = [bytes[n * STRIDE + 24 + k], bytes[n * STRIDE + 28 + k] / 255];
      if (!share) continue;
      const at = reach(all[bone], p[0] - from[bone][0], p[1] - from[bone][1], p[2] - from[bone][2]);
      [x, y] = [x + at[0] * share, y + at[1] * share];
    }
    if (y > -9) [tall, wide] = [Math.max(tall, y), Math.max(wide, Math.abs(x) * 2)];
  }
  return { tall, wide, far, corners: made.count };
}

/** From what was written down to a creature, with everything that is wrong with it. */
export function make(spec: Spec): Report {
  const out: Report = { id: typeof spec?.name === 'string' ? idOf(spec.name) : '', kind: null, errors: [], warnings: [], facts: null };
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) return { ...out, errors: ['the file should hold one creature: { "name": "...", "base": "..." }'] };
  out.errors = readable(spec);
  if (out.errors.length) return out;
  const base = KINDS[spec.base];
  const kind = assemble(spec);
  if (spec.bird && !base.bird) out.errors.push(`bird: ${spec.base} is not a bird, start from one that is`);
  if (spec.critter && !base.critter) out.errors.push(`critter: ${spec.base} is not a bug or a sea creature, start from one that is`);
  if (kind.critter && (!Array.isArray(kind.critter.limbs) || kind.critter.limbs.some((l) => !Array.isArray(l?.blobs) || !(l.joints > 0) || !(l.long > 0)))) out.errors.push('critter.limbs: each limb needs blobs, joints and long. The whole list is replaced, so copy those you keep from `show`');
  if (out.errors.length) return out;

  // shapes in the air
  for (const i of loose(kind.head, kind.skull ?? HEAD)) out.errors.push(`head: ${JSON.stringify(kind.head[i])} floats beside the head. Move it closer, or make it larger`);
  const torso = kind.torso ?? torsoOf(kind.fat);
  if (torso.length) for (const i of loose(torso)) out.errors.push(`torso: ${JSON.stringify(torso[i])} floats beside the body`);
  // the face is painted on whatever is in front there
  const at = skullOf(kind);
  const [ex, ey, ew, eh] = kind.face.eye;
  const on = (x: number, y: number) => front(at, x, y) > -0.1;
  if (!on(ex, ey)) out.errors.push(`face.eye: there is no head at ${ex}, ${ey}, so the eyes would not show`);
  else if (![[ex + ew * 0.8, ey], [ex, ey + eh * 0.8], [ex, ey - eh * 0.8]].every(([x, y]) => on(x, y))) out.warnings.push('face.eye: part of the eyes runs over the edge of the head');
  if (ex < ew * 0.85) out.warnings.push(`face.eye: the eyes overlap in the middle. x should be at least ${(ew * 0.95).toFixed(2)}`);
  if (!on(0, kind.face.mouth[0])) out.errors.push(`face.mouth: there is no head at a height of ${kind.face.mouth[0]}`);

  let size: ReturnType<typeof measure>;
  try {
    size = measure(kind);
  } catch (e) {
    out.errors.push(`it could not be built: ${(e as Error).message}. Compare it with \`show ${spec.base}\``);
    return out;
  }
  if (!Number.isFinite(size.tall + size.wide) || size.far > 2.5) out.errors.push(`a shape reaches ${size.far.toFixed(1)} from the middle of its part. Everything should stay within 2.5, and most within 1`);
  if (size.corners > 45_000) out.errors.push(`it has ${size.corners} corners, too many for a page. Use fewer quills, lumps or pieces`);
  else if (size.corners > 30_000 && !kind.bird) out.warnings.push(`it has ${size.corners} corners, others have about 12000. Fewer quills or a larger step would build faster`);
  // the base was given its size by eye, with room for how it moves: that room stays, whatever else has grown
  const was = measure(base);
  const round = (v: number) => Math.round(v * 100) / 100;
  if (spec.tall === undefined) kind.tall = round(base.tall + size.tall - was.tall);
  if (spec.wide === undefined) {
    const wide = (base.wide ?? Math.max(1.9, was.wide)) + size.wide - was.wide;
    if (wide > 1.95 && (base.wide || size.wide > was.wide + 0.02)) kind.wide = round(wide);
  }
  if (size.tall > kind.tall * 1.12) out.warnings.push(`tall: it is ${size.tall.toFixed(2)} high, so with tall ${kind.tall} its top is cut off. Leave tall out and it is measured`);
  if (JSON.stringify(kind) === JSON.stringify({ ...structuredClone(base), tall: kind.tall, ...(kind.wide ? { wide: kind.wide } : {}) })) out.warnings.push(`it is the same as ${spec.base}. Give it a coat, a face or shapes of its own`);
  out.facts = { tall: round(size.tall), wide: round(size.wide), corners: size.corners };
  if (!out.errors.length) out.kind = kind;
  return out;
}

/* ── For the engine ── */

const SIZE = 200;
/** It flat, in a few shapes: shown where there is no WebGL, and it tells the engine where the middle is. */
function flat({ coat, ears }: Kind): Mark[] {
  const egg = (x: number, y: number, rx: number, ry: number, fill: string): Mark => ({
    kind: 'shape', parts: [], fill, w: 1, closed: true,
    pts: Array.from({ length: 24 }, (_, i): Point => [x + Math.cos((i * Math.PI) / 12) * rx, y + Math.sin((i * Math.PI) / 12) * ry]),
  });
  return [
    ...(ears ? [egg(62, 36, 17, 20, coat.coat), egg(138, 36, 17, 20, coat.coat)] : []),
    egg(100, 140, 42, 44, coat.coat), egg(100, 150, 24, 28, coat.light), egg(100, 74, 60, 48, coat.coat),
    egg(78, 78, 9, 11, coat.line), egg(122, 78, 9, 11, coat.line), egg(100, 94, 6, 4, coat.nose),
  ];
}
export const artOf = (kind: Kind): Packed => pack({ size: SIZE, marks: flat(kind), pet: kind });
/** Only whoever touches the ground has a shadow. */
export const stands = (kind: Kind) => !['swim', 'hover'].includes(gaitOf(kind) ?? '');
export const library = () => Object.entries(KINDS).map(([id, k]) => ({ id, group: id in BIRDS ? 'birds' : id in BUGS ? 'bugs' : id in SEAS ? 'sea' : 'animals', about: k.critter ? k.critter.gait : k.bird ? k.bird.gait : (k.rest ?? 'SIT').toLowerCase() }));
export const bodyOf = (id: string): Kind | undefined => (Object.hasOwn(KINDS, id) ? KINDS[id] : undefined);
