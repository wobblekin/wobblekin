import { both, clamp, egg, gather, melt, mirror, mix, sculpt, smooth, span, stack, stick, stroke } from './clay.ts';
import type { Body, Field, Part, Skin, V3 } from './clay.ts';

// One way to build all furry animals. A kind is plain data: soft shapes, where its colours go, its ears, tail and face.
// So copied code carries this file once and a page of numbers for the animal that was chosen.
// Units: a cat sits two high. It looks along z, and x is your right. Each piece is modelled standing straight, round the
// joints of its own bones, and overlaps the next one, so no pose can tear it.

/** Its bones. Those of the right side follow three after those of the left. `more` are three for a trunk or two wings. */
export const BONE = { hips: 0, chest: 1, head: 2, earL: 3, earR: 4, armL: 5, foreL: 6, pawL: 7, armR: 8, foreR: 9, handR: 10, thighL: 11, shinL: 12, footL: 13, thighR: 14, shinR: 15, footR: 16, tail: 17, neck: 23, more: 24 } as const;
export const TAIL = 6;
export const BONES = 27;
/** Lengths between joints. */
export const LONG = { arm: 0.23, fore: 0.23, thigh: 0.2, shin: 0.2, tail: 0.165, spine: 0.2, neck: 0.5, more: 0.17 };

/** What colour a shape has: coat, stripe, light, bare skin, the extra one, or the wet nose. */
export type Tint = 0 | 1 | 2 | 3 | 4 | 5;
/** A soft shape. In capitals it is on both sides. Lengths in units; `k` is how softly it melts into the others.
 *  e: an egg     x y z  rx ry rz  k tint fur
 *  s: a stick    x y z  x y z  r r  k tint fur
 *  o: a ring     x y z  R r  high  k tint fur
 *  q: quills on an egg  x y z  rx ry rz  how many, long, thick, k tint fur, droop, front limit, lower limit
 *  w: lumps on an egg   x y z  rx ry rz  how many, thick, k tint fur, front limit, lower limit */
export type Blob = readonly [kind: string, ...numbers: number[]];
/** Where a colour goes on top of the shapes. In capitals it is on both sides.
 *  b: inside an egg  x y z  rx ry rz  soft
 *  y: a band         from, to, soft, ragged
 *  m: a muzzle       half width, middle, half height, half width between the eyes, its top
 *  t: a spiral seen from the side   z y  distance between turns, width, radius
 *  strokes, u v  u v  width width soft: f seen from the front, h from behind, s from the side, c over the crown, r round the body */
export type Paint = readonly [tint: Tint, kind: string, ...numbers: number[]];
export interface Ear {
  /** point, round or leaf. */
  form: 0 | 1 | 2;
  at: V3;
  /** Half as wide, how high and how thick. A pointed one is measured in cat's ears. */
  size: V3;
  /** Outwards from upright, how it faces, and forwards. */
  roll: number; yaw: number; nod: number;
  back?: Tint; inner?: Tint; tip?: Tint;
  /** Not hollow. */
  full?: 1;
  /** Fluff in the inner corner. */
  fluff?: 1;
  fur?: number;
}
export interface Piece { bone: 'head' | 'chest' | 'neck' | 'trunk' | 'wing'; blobs: readonly Blob[]; paint?: readonly Paint[]; step?: number; fur?: number }
export interface Kind {
  coat: Coat;
  /** Its height with ears, in units. */
  tall: number;
  /** How wide with its ears, if they stand out far. */
  wide?: number;
  /** Fur on the head, the body and the tail. Three zeros is smooth skin. */
  fur: V3;
  /** The usual round skull, unless it has its own. */
  skull?: readonly Blob[];
  /** What is added to the skull. */
  head: readonly Blob[];
  ears?: Ear;
  torso?: readonly Blob[];
  /** How stout the usual torso is. */
  fat?: number;
  /** Thickness of arms and legs, 0 for none. */
  limbs?: [arm: number, leg: number];
  feet?: 'paw' | 'hoof' | 'foot';
  /** The colour of its hooves. */
  hoof?: Tint;
  /** `pose` is the way it leaves the body: round, up, and how much both change to its tip. */
  tail?: { long: number; thick: V3; tint?: Tint; paint?: readonly Paint[]; pose?: readonly [number, number, number, number] };
  more?: readonly Piece[];
  paint?: { head?: readonly Paint[]; torso?: readonly Paint[]; arm?: readonly Paint[]; leg?: readonly Paint[] };
  face: Looks;
  /** How it stands when nothing happens. */
  rest?: 'SIT' | 'PLOP' | 'STAND' | 'LOAF' | 'SLUG';
  neck?: number;
  /** Turned a little when it stands in its place, so that its body shows. */
  turn?: number;
}
/** The colours of a coat, as hex. */
export interface Coat { coat: string; stripe: string; light: string; bare: string; extra: string; nose: string; line: string; iris: string }
export interface Looks {
  /** x, y, half as wide, half as high. */
  eye: readonly [number, number, number, number];
  /** Height, size, and the line up to the nose. */
  mouth: readonly [number, number, number];
  /** Height, size and form: a cat's, a dog's, a koala's; or none. */
  nose?: readonly [number, number, 0 | 1 | 2];
  nostrils?: readonly [number, number, number, number];
  /** x, y and strength. */
  brow: readonly [number, number, number];
  blush: readonly [number, number, number];
  whiskers?: number;
  /** How far its mouth is open when it is happy. */
  grin?: number;
  /** Two small teeth. */
  fangs?: 1;
  /** A light ring round the eyes. */
  ring?: 1;
  /** Eyes are shut unless something happens. */
  sleepy?: 1;
}

const max = Math.max;
/** Where each bone starts in the piece it belongs to. */
export const starts = (kind: Kind): V3[] => {
  const [x, y, z] = kind.ears?.at ?? [0.4, 0.4, 0];
  return [
    [0, 0, 0], [0, LONG.spine, 0], [0, 0, 0], [-x, y, z], [x, y, z],
    ...[0, 1].flatMap((): V3[] => [[0, 0, 0], [0, -LONG.arm, 0], [0, -LONG.arm - LONG.fore, 0]]),
    ...[0, 1].flatMap((): V3[] => [[0, 0, 0], [0, -LONG.thigh, 0], [0, -LONG.thigh - LONG.shin, 0]]),
    ...Array.from({ length: TAIL }, (_, i): V3 => [0, i * (kind.tail?.long ?? 0.05), 0]),
    [0, 0, 0],
    ...(kind.more?.some((p) => p.bone === 'wing') ? [0, 0, 0] : [0, 1, 2]).map((i): V3 => [0, -i * LONG.more, 0]),
  ];
};
/** Shares along a chain of bones, soft at each joint. `at` counts bones: 1.5 is the middle of the second. */
const chain = (first: number, at: number, count: number, soft: number): [number, number][] => {
  const out: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    const share = (i ? smooth(-soft, soft, at - i) : 1) * (i < count - 1 ? 1 - smooth(-soft, soft, at - i - 1) : 1);
    if (share > 0.002) out.push([first + i, share]);
  }
  return out;
};

/* ── Shapes ── */

const isUpper = (s: string) => s !== s.toLowerCase();
interface Shape { at: Field; k: number; tint: number; fur: number; low: V3; high: V3 }
/** Points spread evenly over a ball. */
const spread = (n: number): V3[] => Array.from({ length: n }, (_, i) => {
  const y = 1 - ((i + 0.5) * 2) / n;
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r];
});
const box = (points: readonly V3[], r: number): [V3, V3] => [0, 1].map((hi) => [0, 1, 2].map((i) => (hi ? Math.max(...points.map((p) => p[i])) + r : Math.min(...points.map((p) => p[i])) - r)) as unknown as V3) as [V3, V3];
/** Data to shapes. Quills and lumps become many, so that each spot only has to look at those nearby. */
function shape([kind, ...n]: Blob): Shape[] {
  const two = isUpper(kind);
  const wide = (points: V3[]) => (two ? [...points, ...points.map(([x, y, z]): V3 => [-x, y, z])] : points);
  const [c, r] = [n.slice(0, 3) as unknown as V3, n.slice(3, 6) as unknown as V3];
  switch (kind.toLowerCase()) {
    case 'e': {
      const [low, high] = box(wide([[c[0] - r[0], c[1] - r[1], c[2] - r[2]], [c[0] + r[0], c[1] + r[1], c[2] + r[2]]]), 0);
      return [{ at: (x, y, z) => egg(two ? Math.abs(x) : x, y, z, c, r), k: n[6] ?? 0.1, tint: n[7] ?? 0, fur: n[8] ?? -1, low, high }];
    }
    case 's': {
      const [low, high] = box(wide([c, r]), Math.max(n[6], n[7]));
      return [{ at: (x, y, z) => stick(two ? Math.abs(x) : x, y, z, c, r, n[6], n[7]), k: n[8] ?? 0.05, tint: n[9] ?? 0, fur: n[10] ?? -1, low, high }];
    }
    case 'o': {
      const [low, high] = box([[c[0] - n[3], c[1] - n[5] + n[4], c[2] - n[3]], [c[0] + n[3], c[1] + n[5] - n[4], c[2] + n[3]]], n[4]);
      return [{ at: (x, y, z) => span(span(x - c[0], z - c[2]) - n[3], ((y - c[1]) * n[4]) / n[5]) - n[4], k: n[6] ?? 0.03, tint: n[7] ?? 0, fur: n[8] ?? -1, low, high }];
    }
    case 'q': {
      const [count, long, thick, k, tint, fur = 0, droop = 0.4, front = 0.3, under = -1] = n.slice(6);
      return spread(count).filter((p) => p[2] < front && p[1] > under).map((p) => {
        const a: V3 = [c[0] + p[0] * r[0], c[1] + p[1] * r[1], c[2] + p[2] * r[2]];
        const way = [p[0] / r[0], p[1] / r[1] - droop * (1.2 - p[1]) * 1.6, p[2] / r[2] - 0.35 * droop];
        const l = span(way[0], way[1], way[2]) / long;
        const b: V3 = [a[0] + way[0] / l, a[1] + way[1] / l, a[2] + way[2] / l];
        const [low, high] = box([a, b], thick);
        return { at: (x: number, y: number, z: number) => stick(x, y, z, a, b, thick, thick * 0.22), k, tint, fur, low, high };
      });
    }
    default: {
      const [count, thick, k, tint, fur = 0, front = 2, under = -1] = n.slice(6);
      return spread(count).filter((p) => p[2] < front && p[1] > under).map((p) => {
        const a: V3 = [c[0] + p[0] * r[0], c[1] + p[1] * r[1], c[2] + p[2] * r[2]];
        const [low, high] = box([a], thick);
        return { at: (x: number, y: number, z: number) => span(x - a[0], y - a[1], z - a[2]) - thick, k, tint, fur, low, high };
      });
    }
  }
}

/* ── Colours ── */

type Look = [stripe: number, light: number, bare: number, extra: number];
const put = (m: Look, tint: number, k: number) => {
  if (k <= 0) return;
  for (let i = 0; i < 4; i++) m[i] = mix(m[i], tint === i + 1 ? 1 : tint === 5 && i === 3 ? -1 : 0, k);
};
/** How much of a colour goes here. `a` is x without its side. */
function amount([, kind, ...n]: Paint, x: number, y: number, z: number): number {
  const u = isUpper(kind) ? Math.abs(x) : x;
  switch (kind.toLowerCase()) {
    case 'b': {
      const soft = n[6] ?? 0.12;
      return smooth(1 + soft, 1 - soft, span((u - n[0]) / n[3], (y - n[1]) / n[4], (z - n[2]) / n[5]));
    }
    case 'y': {
      const at = y + (n[3] ?? 0.005) * Math.sin(Math.atan2(x, z) * 9);
      return smooth(n[0] - n[2], n[0] + n[2], at) * smooth(n[1] + n[2], n[1] - n[2], at);
    }
    case 'm': {
      const [wide, mid, high, blaze, top] = n;
      const a = Math.abs(x);
      const lip = wide * Math.sqrt(clamp(1 - ((y - mid) / high) ** 2)) + 0.03 * Math.sin(y * 60);
      const under = smooth(mid + 0.13, mid - 0.01, y) * smooth(wide + 0.16, wide + 0.04, a);
      const between = blaze > 0 ? smooth(0.03, -0.02, a - blaze * smooth(top - 0.04, mid + 0.21, y)) * smooth(top, top - 0.11, y) : 0;
      return smooth(0.05, 0.3, z) * max(smooth(0.05, -0.05, a - lip) * smooth(mid + high + 0.065, mid + high - 0.015, y), between, under);
    }
    case 't': {
      const [far, turn] = [span(z - n[0], y - n[1]), Math.atan2(y - n[1], z - n[0]) / (Math.PI * 2)];
      const off = Math.abs((((far / n[2] - turn) % 1) + 1) % 1 - 0.5) * n[2];
      return smooth(n[3] + 0.012, n[3] - 0.012, off) * smooth(n[4], n[4] - 0.04, far) * smooth(0.06, 0.12, Math.abs(x));
    }
    case 'f': return stroke(u, y, [n[0], n[1]], [n[2], n[3]], n[4], n[5], n[6] ?? 0.025) * smooth(0.05, 0.15, z);
    case 'h': return stroke(u, y, [n[0], n[1]], [n[2], n[3]], n[4], n[5], n[6] ?? 0.025) * smooth(-0.2, -0.26, z);
    case 's': return stroke(z, y, [n[0], n[1]], [n[2], n[3]], n[4], n[5], n[6] ?? 0.025) * smooth(n[7] ?? 0.02, (n[7] ?? 0.02) + 0.09, u);
    case 'c': {
      // the angle over the crown, from the brow to the nape
      let up = Math.atan2(y, z);
      if (up < -1.2) up += Math.PI * 2;
      return stroke(u, up, [n[0], n[1]], [n[2], n[3]], n[4], n[5], n[6] ?? 0.03) * (n[1] > 1.6 ? smooth(0, -0.12, z) : 1);
    }
    default: return stroke(Math.abs(Math.atan2(x, -z)) * (isUpper(kind) ? 1 : Math.sign(x) || 1), y, [n[0], n[1]], [n[2], n[3]], n[4], n[5], n[6] ?? 0.022);
  }
}

interface Mould { low: V3; high: V3; step: number; parts: Part[] }
type Bones = Part['bones'];
/** Shapes and paint as parts for the sculptor. Plain ones are one part; quills and lumps are parts of their own. */
function mould(blobs: readonly Blob[], paint: readonly Paint[], step: number, bones: Bones, fur: (x: number, y: number, z: number, m: Look) => number, way: (x: number, y: number, z: number, m: Look) => V3): Mould {
  const [plain, many] = [blobs.filter(([k]) => !/[qw]/i.test(k)).flatMap(shape), blobs.filter(([k]) => /[qw]/i.test(k)).flatMap(shape)];
  const field: Field = (x, y, z) => {
    let d = plain[0].at(x, y, z);
    for (let i = 1; i < plain.length; i++) d = melt(d, plain[i].at(x, y, z), plain[i].k);
    return d;
  };
  const skin = (list: readonly Shape[]) => (x: number, y: number, z: number): Skin => {
    const m: Look = [0, 0, 0, 0];
    let own = -1;
    if (list.length > 1) {
      const far = list.map((s) => s.at(x, y, z));
      const least = Math.min(...far);
      let [sum, long, some] = [0, 0, 0];
      far.forEach((d, i) => {
        const w = Math.exp((least - d) / 0.012);
        if (w < 0.004) return;
        sum += w;
        const { tint } = list[i];
        if (tint) m[tint === 5 ? 3 : tint - 1] += tint === 5 ? -w : w;
        if (list[i].fur >= 0) (long += w * list[i].fur, some += w);
      });
      for (let i = 0; i < 4; i++) m[i] /= sum;
      if (some > sum / 2) own = long / some;
    } else {
      put(m, list[0].tint, 1);
      own = list[0].fur;
    }
    for (const p of paint) if (!(p[1] === 'keep')) put(m, p[0], amount(p, x, y, z));
    return { marks: [m[0], m[1], m[2]], extra: m[3], fur: own >= 0 ? own : fur(x, y, z, m), way: way(x, y, z, m) };
  };
  const all = [...plain, ...many];
  const [low] = box(all.map((s) => s.low), 0.07);
  const [, high] = box(all.map((s) => s.high), 0.07);
  return { low, high, step, parts: [{ at: field, k: 0.01, skin: skin(plain), bones }, ...many.map((s): Part => ({ at: s.at, k: s.k, skin: skin([s]), bones }))] };
}

/* ── Ears ── */

const TRIANGLE = [[-0.135, 0.08], [0.135, -0.08], [0.133, 0.28]] as const;
function ear(e: Ear, fur: number): Part & { low: V3; high: V3 } {
  const [ax, ay, az] = e.at;
  const [w, h, d] = e.size;
  const [cr, sr, cy, sy, cn, sn] = [Math.cos(e.roll), Math.sin(e.roll), Math.cos(e.yaw), Math.sin(e.yaw), Math.cos(e.nod), Math.sin(e.nod)];
  const high = e.form ? h : 0.42 * h;
  const small = e.form ? Math.min(1, w / 0.2) : Math.min(w, h);
  /** The space of an ear: across, up and forwards. */
  const local = (x: number, y: number, z: number): V3 => {
    const [a, b] = [Math.abs(x) - ax, y - ay];
    const c = z - az;
    const [u, v] = [a * cr - b * sr, a * sr + b * cr];
    const [p, q] = [u * cy - c * sy, c * cy + u * sy];
    return [p, v * cn - q * sn, q * cn + v * sn];
  };
  /** How far outside its outline, seen from the front. */
  const edge = (u: number, v: number) => {
    if (e.form) {
      const t = v / h;
      const taper = e.form === 2 ? (1 - 0.58 * smooth(0.45, 1.08, t)) * mix(0.68, 1, smooth(-0.1, 0.4, t)) : 1;
      return egg(u / taper, v, 0, [0, h * 0.46, 0], [w, h * 0.54, 1]) * mix(taper, 1, 0.4);
    }
    const [x, y] = [u / w, v / h];
    let [near, inside] = [9, 9];
    for (let i = 0; i < 3; i++) {
      const [a, b] = [TRIANGLE[i], TRIANGLE[(i + 1) % 3]];
      const [ex, ey, wx, wy] = [b[0] - a[0], b[1] - a[1], x - a[0], y - a[1]];
      const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey));
      near = Math.min(near, span(wx - t * ex, wy - t * ey));
      inside = Math.min(inside, (ex * wy - ey * wx) / span(ex, ey));
    }
    return ((inside > 0 ? -near : near) - 0.104) * Math.min(w, h);
  };
  const thick = (v: number, o: number) => d * (1 - 0.56 * smooth(0, high, v)) * Math.sqrt(clamp(-o / (0.15 * small), 0.05, 1));
  const rim = 0.062 * mix(1, small, 0.7);
  const parts = (x: number, y: number, z: number) => {
    const [u, v, f] = local(x, y, z);
    const o = edge(u, v);
    const deep = -f + 0.1 * (v - 0.08);
    return [u, v, o, deep, thick(v, o)] as const;
  };
  const reach = Math.max(w, h) * (e.form ? 1.25 : 0.62) + 0.06;
  return {
    k: 0.035,
    low: [-ax - reach, ay - reach, az - reach], high: [ax + reach, ay + reach, az + reach],
    at(x, y, z) {
      const [, , o, deep, back] = parts(x, y, z);
      const solid = both(both(o, deep - back, 0.05), -deep - 0.055 * mix(1, small, 0.6), 0.07 * mix(1, small, 0.6));
      return e.full ? solid : both(solid, -both(o + rim, deep - back + 0.058 * mix(1, small, 0.5), 0.05), 0.022);
    },
    skin(x, y, z) {
      const [u, v, o, deep, back] = parts(x, y, z);
      const inner = smooth(-0.71 * rim, -rim, o) * (e.full ? smooth(0.01, -0.02, deep) : smooth(-0.002, -0.016, deep - back));
      const fluff = e.fluff ? inner * smooth(0.2, 0.09, span((u + 0.09 * w) / w, ((v - 0.08) / h) * 0.8)) : 0;
      const m: Look = [0, 0, 0, 0];
      put(m, e.back ?? 0, 1);
      if (e.tip !== undefined) put(m, e.tip, smooth(high * 0.62, high * 0.74, v + 0.02 * Math.sin(u * 60)));
      put(m, e.inner ?? 3, inner);
      put(m, 2, fluff);
      return {
        marks: [m[0], m[1], m[2]], extra: m[3],
        fur: fur ? mix(e.fur ?? fur, 0.004, inner) + 0.1 * fluff : 0,
        way: fluff > 0.3 ? [Math.sign(x) * 0.9, 0.5, 0.5] : inner > 0.5 ? [0, 1, 0] : [Math.sign(x) * sr, cr, -0.3],
      };
    },
    bones(x, y, z) {
      const [, v] = local(x, y, z);
      const k = 0.94 * smooth(-0.02, 0.18, v);
      return [[BONE.head, 1 - k], [x < 0 ? BONE.earL : BONE.earR, k]];
    },
  };
}

/* ── Feet ── */

const TOES = [[-0.68, 0.5], [-0.25, 0.76], [0.25, 0.76], [0.68, 0.5]] as const;
/** A paw with four toes. `w` is half as wide as it is, `l` half as long. */
function paw(x: number, y: number, z: number, w: number, l: number) {
  const h = 0.09;
  let d = egg(x, y, z, [0, 0, 0], [w, h, l]);
  for (const [a, b] of TOES) d = melt(d, egg(x, y, z, [a * w, -0.006, b * l], [0.345 * w, 0.84 * h, 0.4 * l]), 0.03);
  d = melt(d, egg(x, y, z, [0, -0.82 * h, -0.06 * l], [0.5 * w, 0.32 * h, 0.36 * l]), 0.012);
  for (const [a, b] of TOES) d = melt(d, egg(x, y, z, [a * w * 0.94, -0.7 * h, b * l * 0.82], [0.2 * w, 0.3 * h, 0.19 * l]), 0.008);
  return d;
}
/** The pink under it: a pad of three lobes and a bean on each toe. */
function pads(x: number, y: number, z: number, w: number, l: number) {
  const [u, v] = [Math.abs(x) / w, z / l];
  let d = Math.min(span(u / 0.34, (v - 0.02) / 0.3), span((u - 0.24) / 0.26, (v + 0.18) / 0.24));
  for (const [a, b] of TOES) d = Math.min(d, span((x / w - a * 0.94) / 0.21, (v - b * 0.82) / 0.2));
  return smooth(1.25, 1, d) * smooth(-0.05, -0.062, y);
}
/** A hoof: round, wider at the ground, flat below. */
const hoof = (x: number, y: number, z: number) => both(stick(x, y, z, [0, 0.03, 0], [0, -0.08, 0.012], 0.098, 0.122), -y - 0.078, 0.03);
/** A round foot with three soft toes. */
function foot(x: number, y: number, z: number, w: number, l: number) {
  let d = egg(x, y, z, [0, 0, 0], [w, 0.088, l]);
  for (const a of [-0.62, 0, 0.62]) d = melt(d, egg(x, y, z, [a * w, -0.014, (a ? 0.66 : 0.86) * l], [0.36 * w, 0.066, 0.34 * l]), 0.02);
  return d;
}

/* ── The whole animal ── */

const HEAD: readonly Blob[] = [['e', 0, 0.03, -0.02, 0.72, 0.55, 0.595], ['E', 0.27, -0.2, 0.06, 0.475, 0.345, 0.46, 0.24]];
/** Where the front of the head is, at some height. */
const front = (at: Field, x: number, y: number) => {
  let z = 1.5;
  for (let i = 0; i < 40 && z > -0.5; i++) {
    const d = at(x, y, z);
    if (d < 0.002) break;
    z -= Math.max(0.004, d * 0.8);
  }
  return z;
};
const noseOf = ([y, s, form]: readonly [number, number, 0 | 1 | 2], z: number): Blob[] => {
  const e = (x: number, dy: number, dz: number, rx: number, ry: number, rz: number, k = 0.03): Blob => [x ? 'E' : 'e', x * s, y + dy * s, z + dz * s, rx * s, ry * s, rz * s, k * s, 5, 0];
  if (form === 2) return [e(0, 0, 0, 0.105, 0.15, 0.075), e(0, -0.05, 0.005, 0.115, 0.1, 0.075, 0.05)];
  if (form === 1) return [e(0, 0.004, 0.004, 0.074, 0.046, 0.05), e(0, -0.03, 0, 0.036, 0.03, 0.04, 0.03)];
  return [e(0.03, 0.012, 0, 0.036, 0.026, 0.034, 0.035), e(0, -0.016, -0.004, 0.026, 0.026, 0.028, 0.035), e(0, 0.014, 0, 0.05, 0.022, 0.03, 0.02)];
};
/** The field of the skull, for everything that has to sit on it. */
const skullOf = (kind: Kind): Field => {
  const list = [...(kind.skull ?? HEAD), ...kind.head].filter(([k]) => !/[qw]/i.test(k)).flatMap(shape);
  return (x, y, z) => list.reduce((d, s, i) => (i ? melt(d, s.at(x, y, z), s.k) : s.at(x, y, z)), 0);
};
const down = (): V3 => [0, -1, 0.1];

/** Model it, a little at a time, so that a page can do other things in between. `fine` 1 is for a large picture, 0 is out of bricks. */
export function* model(kind: Kind, fine = 1): Generator<void, Body> {
  const make = (parts: readonly Part[], low: V3, high: V3, step: number) => (fine ? sculpt(parts, low, high, step / fine) : stack(parts, low, high));
  const { fur, paint = {}, face, fat = 1, feet = 'paw', limbs = [1, 1], tail } = kind;
  const [eye, nose] = [face.eye, face.nose];
  const skull = skullOf(kind);
  const sleek = !fur[0];
  const all: Body[] = [];
  const cast = function* ({ parts, low, high, step }: Mould) { all.push(yield* make(parts, low, high, step)); };

  // the head: fur is short round the eyes and the mouth, and lies away from the nose
  const mouth = face.mouth[0];
  const head = mould([...(kind.skull ?? HEAD), ...kind.head], paint.head ?? [], 0.0235, () => [[BONE.head, 1]], (x, y, z) => {
    if (sleek) return 0;
    const a = Math.abs(x);
    const near = span((a - eye[0]) / eye[2], (y - eye[1]) / eye[3]);
    const short = z > 0 ? Math.min(0.45 + 0.55 * smooth(0.9, 1.5, near), smooth(0.03, 0.16, span(x, (y - (nose?.[0] ?? mouth)) * 1.2)), 0.3 + 0.7 * smooth(0.08, 0.3, span(x, y - mouth + 0.07))) : 1;
    return fur[0] * short + 0.03 * smooth(0.52, 0.72, a) * smooth(0.12, -0.05, y) + 0.022 * smooth(0.16, 0.02, span(x, z - 0.08)) * smooth(0.45, 0.56, y);
  }, (x, y, z) => [x, (y + 0.22) * 1.1, z - 0.75 + 0.2 * Math.abs(x)]);
  if (kind.ears) {
    const e = ear(kind.ears, fur[0]);
    head.parts.push(e);
    [head.low, head.high] = [box([head.low, e.low], 0)[0], box([head.high, e.high], 0)[1]];
  }
  yield* cast(head);
  if (nose) yield* cast(mould(noseOf(nose, front(skull, 0, nose[0]) - (nose[2] ? 0.012 : -0.004)), [], 0.0125, () => [[BONE.head, 1]], () => 0, down));

  // the hips are zero, the chest is above
  yield* cast(mould(kind.torso ?? [['s', 0, 0.355 * max(0, fat - 1), 0, 0, 0.4, 0.01, 0.355 * fat, 0.258 * mix(1, fat, 0.6)], ['e', 0, -0.02, 0.02, 0.375 * fat, 0.335, 0.36 * fat, 0.1]], paint.torso ?? [], 0.03,
    (_, y) => chain(BONE.hips, y / LONG.spine, 2, 0.85), (_, y, z, m) => fur[1] && fur[1] + 0.03 * m[1] * smooth(0.1, 0.45, y) * smooth(0, 0.1, z), (x) => [x * 0.2, -1, 0.1]));

  if (tail) {
    const [long, [a, b, c]] = [tail.long * (TAIL - 0.3), tail.thick];
    const most = max(a, b, c) + 0.02;
    yield* cast({
      low: [-most, -most, -most], high: [most, long + most, most], step: Math.min(0.026, max(0.013, most / 4)),
      parts: [{
        at: (x, y, z) => { const t = clamp(y, 0, long); const k = t / long; return span(x, y - t, z) - (k < 0.5 ? mix(a, b, smooth(0, 0.5, k)) : mix(b, c, smooth(0.5, 1, k))); },
        k: 0.05,
        skin(x, y, z) {
          const m: Look = [0, 0, 0, 0];
          put(m, tail.tint ?? 0, 1);
          for (const p of tail.paint ?? []) put(m, p[0], amount(p, x, y, z));
          return { marks: [m[0], m[1], m[2]], extra: m[3], fur: fur[2], way: [0, 1, 0] };
        },
        bones: (_, y) => chain(BONE.tail, clamp(y / tail.long, 0, TAIL - 0.01), TAIL, 0.5),
      }],
    });
  }

  // from the shoulder, or the hip, straight down
  const limb = function* (name: 'arm' | 'leg', wide: number): Generator<void, Body> {
    const arm = name === 'arm';
    const [up, low] = arm ? [LONG.arm, LONG.fore] : [LONG.thigh, LONG.shin];
    const full = up + low;
    const [ahead, w, l] = arm ? [0.01, 0.13, 0.15] : [0.055, 0.122, 0.165];
    const end: Field = feet === 'hoof' ? (x, y, z) => hoof(x, y + full, z - ahead * 0.6) : feet === 'foot' ? (x, y, z) => foot(x, y + full, z - ahead, w, l) : (x, y, z) => paw(x, y + full, z - ahead, w, l);
    const upper: Field = arm
      ? (x, y, z) => Math.min(stick(x, y, z, [0, 0, 0], [0, -up, 0], 0.135 * wide, 0.112 * wide), stick(x, y, z, [0, -up, 0], [0, -full, 0], 0.112 * wide, 0.1 * wide))
      : (x, y, z) => melt(egg(x, y, z, [0, -0.045, 0], [0.185 * wide, 0.265, 0.255 * wide]), stick(x, y, z, [0, -up, 0], [0, -full, 0], 0.12 * wide, 0.09 * wide), 0.09);
    return yield* make([{
      at: (x, y, z) => melt(upper(x, y, z), end(x, y, z), 0.05),
      k: 0.05,
      skin(x, y, z) {
        const m: Look = [0, 0, 0, 0];
        for (const p of paint[name] ?? []) put(m, p[0], amount(p, x, y, z));
        if (feet === 'hoof') put(m, kind.hoof ?? 4, smooth(0.035, 0.015, y + full));
        const pink = feet === 'paw' ? pads(x, y + full, z - ahead, w, l) : feet === 'hoof' ? smooth(0.04, 0.02, y + full) : 0;
        return { marks: [m[0], m[1], m[2]], extra: m[3], fur: fur[1] && mix(mix(fur[1], 0.018, m[1]), feet === 'hoof' ? 0 : 0.004, pink), way: [0, -1, arm ? 0.25 + m[1] : -0.25 + 1.2 * m[1]] };
      },
      bones: arm
        ? (_, y) => chain(BONE.armL, y > -full + 0.03 ? -y / up : 2.2, 3, 0.3)
        : (_, y) => chain(BONE.thighL, y > -full + 0.03 ? clamp((-y - 0.02) / up, 0, 3) : 2.2, 3, 0.35),
    }], arm ? [-0.24, -0.64, -0.24] : [-0.32, -0.58, -0.38], arm ? [0.24, 0.2, 0.3] : [0.32, 0.3, 0.38], arm ? 0.02 : 0.022);
  };
  for (const [i, name] of (['arm', 'leg'] as const).entries()) if (limbs[i]) {
    // modelled as a right one, with the bones of the left
    const one = yield* limb(name, limbs[i]);
    all.push(mirror(one, 0), shifted(one, 3));
    yield;
  }

  for (const { bone, blobs, paint: colours = [], step = 0.022, fur: hair = 0 } of kind.more ?? []) {
    const tie: Bones = bone === 'trunk' ? (_, y) => chain(BONE.more, clamp(-y / LONG.more, 0, 2.99), 3, 0.5) : () => [[bone === 'wing' ? BONE.more : BONE[bone], 1]];
    const m = mould(blobs, colours, step, tie, () => hair, down);
    if (bone !== 'wing') yield* cast(m);
    else {
      const one = yield* make(m.parts, m.low, m.high, m.step);
      all.push(mirror(one, 0), shifted(one, 1));
    }
  }
  return gather(all);
}
/** The right side: as modelled, with its own bones. */
const shifted = (body: Body, by: number) => mirror({ ...mirror(body, 0) }, by);

/** For the lines of the whiskers: from the cheek outwards. */
export const whiskers = (kind: Kind): [from: V3, to: V3, sag: number][] => {
  const { whiskers: long = 0, mouth: [my] } = kind.face;
  if (!long) return [];
  const at = skullOf(kind);
  return [-1, 1].flatMap((s) => ([[0.4, 0.057, 0.5, 0.102, 0.045], [0.41, 0.002, 0.45, -0.058, 0.05], [0.37, -0.048, 0.37, -0.168, 0.045]] as const).map(([x, y, out, to, sag]): [V3, V3, number] => {
    const z = front(at, x, my + y) - 0.004;
    return [[x * s, my + y, z], [(x + out * long) * s, my + to, z - 0.03], sag];
  }));
};
