import { both, clamp, egg, gather, melt, mirror, mix, sculpt, smooth, span, stick, stroke } from './clay.ts';
import type { Body, Part, Skin, V3 } from './clay.ts';

// The ginger cat: every curve and stripe of it, in units of which it sits two high. It looks along z, and x is your right.
// Each piece is modelled standing straight, round the joints of its own bones, and overlaps the next one, so no pose can tear it.

/** Its bones. Those of the right side follow three after those of the left. */
export const BONE = { hips: 0, chest: 1, head: 2, earL: 3, earR: 4, armL: 5, foreL: 6, pawL: 7, armR: 8, foreR: 9, handR: 10, thighL: 11, shinL: 12, footL: 13, thighR: 14, shinR: 15, footR: 16, tail: 17 } as const;
export const TAIL = 6;
export const BONES = BONE.tail + TAIL;
/** Lengths between joints. */
export const LONG = { arm: 0.23, fore: 0.23, thigh: 0.2, shin: 0.2, tail: 0.165, spine: 0.2 };
/** Where each bone starts in the piece it belongs to. */
export const START: readonly V3[] = [
  [0, 0, 0], [0, LONG.spine, 0], [0, 0, 0], [-0.44, 0.34, 0], [0.44, 0.34, 0],
  ...[0, 1].flatMap((): V3[] => [[0, 0, 0], [0, -LONG.arm, 0], [0, -LONG.arm - LONG.fore, 0]]),
  ...[0, 1].flatMap((): V3[] => [[0, 0, 0], [0, -LONG.thigh, 0], [0, -LONG.thigh - LONG.shin, 0]]),
  ...Array.from({ length: TAIL }, (_, i): V3 => [0, i * LONG.tail, 0]),
];
export const EYE = { x: 0.32, y: -0.085, w: 0.162, h: 0.182 };
export const NOSE: V3 = [0, -0.222, 0.655];

const max = Math.max;
const bell = (v: number, wide: number) => Math.exp(-((v / wide) ** 2));
/** Shares along a chain of bones, soft at each joint. `at` counts bones: 1.5 is the middle of the second. */
const chain = (first: number, at: number, count: number, soft: number): [number, number][] => {
  const out: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    const share = (i ? smooth(-soft, soft, at - i) : 1) * (i < count - 1 ? 1 - smooth(-soft, soft, at - i - 1) : 1);
    if (share > 0.002) out.push([first + i, share]);
  }
  return out;
};

/* ── Head: its middle is zero ── */

const EAR = [[0.33, 0.4], [0.6, 0.24], [0.598, 0.6]] as const;
const turn = [Math.cos(0.42), Math.sin(0.42)];
/** The space of an ear: always the right one, turned a little outwards so that it shows from the side too. */
const earSpace = (x: number, y: number, z: number): V3 => {
  const a = Math.abs(x) - 0.5;
  return [a * turn[0] - z * turn[1] + 0.5, y, z * turn[0] + a * turn[1]];
};
/** How far outside its outline, seen from the front. */
const earEdge = (x: number, y: number) => {
  let [near, inside] = [9, 9];
  for (let i = 0; i < 3; i++) {
    const [a, b] = [EAR[i], EAR[(i + 1) % 3]];
    const [ex, ey, wx, wy] = [b[0] - a[0], b[1] - a[1], x - a[0], y - a[1]];
    const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey));
    near = Math.min(near, span(wx - t * ex, wy - t * ey));
    inside = Math.min(inside, (ex * wy - ey * wx) / span(ex, ey));
  }
  return (inside > 0 ? -near : near) - 0.104;
};
const earBack = (y: number, e: number) => (0.15 - 0.085 * smooth(0.3, 0.78, y)) * Math.sqrt(clamp(-e / 0.15, 0.05, 1));
const ear = (x: number, y: number, z: number) => {
  if (y < 0) return 0.13 - y;
  const [a, b, c] = earSpace(x, y, z);
  const e = earEdge(a, b);
  const deep = -c + 0.1 * (b - 0.4);
  const back = earBack(b, e);
  const solid = both(both(e, deep - back, 0.05), -deep - 0.055, 0.07);
  return both(solid, -both(e + 0.062, deep - back + 0.058, 0.05), 0.022);
};
/** 1 in the hollow of an ear. */
const hollow = (x: number, y: number, z: number) => {
  const [a, b, c] = earSpace(x, y, z);
  const e = earEdge(a, b);
  return smooth(-0.044, -0.062, e) * smooth(-0.012, -0.03, -c + 0.1 * (b - 0.4) - earBack(b, e));
};
const ball = (x: number, y: number, z: number) => egg(x, y, z, [0, 0.03, -0.02], [0.72, 0.55, 0.595]);
const skull = (x: number, y: number, z: number) => {
  const a = Math.abs(x);
  let d = ball(x, y, z);
  d = melt(d, egg(a, y, z, [0.27, -0.2, 0.06], [0.475, 0.345, 0.46]), 0.24);
  d = melt(d, egg(a, y, z, [0.075, -0.3, 0.505], [0.135, 0.1, 0.115]), 0.16);
  d = melt(d, egg(x, y, z, [0, -0.385, 0.45], [0.13, 0.09, 0.12]), 0.12);
  // tufts of cheek: one at the height of the eyes' lower edge, one below
  d = melt(d, stick(a, y, z, [0.58, -0.12, 0.1], [0.77, -0.165, 0.05], 0.13, 0.012), 0.09);
  d = melt(d, stick(a, y, z, [0.52, -0.26, 0.1], [0.69, -0.335, 0.05], 0.12, 0.012), 0.08);
  // and one on the crown
  return melt(d, stick(x, y, z, [0.0, 0.5, 0.04], [0.02, 0.62, 0.1], 0.07, 0.012), 0.12);
};
const head = (x: number, y: number, z: number) => melt(skull(x, y, z), ear(x, y, z), 0.035);
const PIECES: Record<'head' | 'torso' | 'arm' | 'leg' | 'tail' | 'nose', { low: V3; high: V3; step: number; part: Part }> = {
  head: {
    low: [-0.95, -0.68, -0.78], high: [0.95, 0.9, 0.78], step: 0.0235,
    part: {
      at: head, k: 0.01,
      skin(x, y, z): Skin {
        const a = Math.abs(x);
        // the angle over the crown, from the brow to the nape
        let up = Math.atan2(y - 0.0, z);
        if (up < -1.2) up += Math.PI * 2;
        const front = smooth(0.05, 0.3, z);
        const stripe = max(
          stroke(x, up, [0, 0.72], [0, 1.32], 0.012, 0.062, 0.03), stroke(a, up, [0.17, 0.88], [0.24, 1.35], 0.01, 0.05, 0.03), // three on the forehead
          stroke(x, up, [0, 1.3], [0, 4.4], 0.05, 0.036, 0.03), // down the back
          ...[[2.05, 0.4], [2.62, 0.5], [3.2, 0.5], [3.72, 0.4]].map(([t, w]) => stroke(a, up, [0.16, t], [0.16 + w, t + 0.02], 0.085, 0.02, 0.05) * smooth(0, -0.12, z)),
          ...[[-0.01, 0.42], [-0.18, 0.46], [-0.36, 0.34]].map(([t, w]) => stroke(z, y, [-0.26, t + 0.02], [-0.26 + w, t], 0.045, 0.006, 0.025) * smooth(0.42, 0.52, a)),
        );
        // the light muzzle runs out to the cheeks, with a point between the eyes
        const lip = 0.46 * Math.sqrt(clamp(1 - ((y + 0.43) / 0.215) ** 2)) + 0.03 * Math.sin(y * 60);
        const under = smooth(-0.3, -0.44, y) * smooth(0.62, 0.5, a);
        const light = front * max(smooth(0.05, -0.05, a - lip) * smooth(-0.15, -0.23, y), smooth(0.03, -0.02, a - 0.115 * smooth(0.2, -0.22, y)) * smooth(0.24, 0.13, y), under);
        const inner = hollow(x, y, z) * smooth(0.24, 0.32, y) * smooth(-0.004, 0.01, ball(x, y, z));
        // fluff in the inner corner of the ear
        const [ex, ey] = earSpace(x, y, z);
        const fluff = inner * smooth(0.2, 0.09, span(ex - 0.375, (ey - 0.4) * 0.8));
        const bare = inner * (1 - 0.0 * fluff);
        const eye = span((a - EYE.x) / EYE.w, (y - EYE.y) / EYE.h);
        const face = z > 0 ? Math.min(0.45 + 0.55 * smooth(0.9, 1.5, eye), smooth(0.03, 0.16, span(x, (y - NOSE[1]) * 1.2)), 0.3 + 0.7 * smooth(0.08, 0.3, span(x, y + 0.37))) : 1;
        const cheek = smooth(0.52, 0.72, a) * smooth(0.12, -0.05, y);
        const crown = smooth(0.16, 0.02, span(x, z - 0.08)) * smooth(0.45, 0.56, y);
        return {
          marks: [stripe * (1 - light) * (1 - inner), max(light, fluff), bare * (1 - fluff)],
          fur: mix(0.034 * face + 0.026 * cheek + 0.022 * crown, 0.004, bare) + 0.1 * fluff,
          way: fluff > 0.3 ? [Math.sign(x) * 0.9, 0.5, 0.5] : inner > 0.5 ? [0, 1, 0] : [x, (y + 0.22) * 1.1, z - 0.75 + 0.2 * a],
        };
      },
      bones: (x, y, z) => {
        const k = 0.94 * smooth(0.3, 0.5, y) * smooth(0.02, -0.03, ear(x, y, z)) * smooth(-0.02, 0.05, ball(x, y, z));
        return [[BONE.head, 1 - k], [x < 0 ? BONE.earL : BONE.earR, k]];
      },
    },
  },
  nose: {
    low: [-0.12, -0.34, 0.5], high: [0.12, -0.12, 0.78], step: 0.0125,
    part: {
      at: (x, y, z) => {
        const a = Math.abs(x);
        return melt(melt(egg(a, y, z, [0.03, NOSE[1] + 0.012, NOSE[2]], [0.036, 0.026, 0.034]), egg(x, y, z, [0, NOSE[1] - 0.016, NOSE[2] - 0.004], [0.026, 0.026, 0.028]), 0.035), egg(x, y, z, [0, NOSE[1] + 0.014, NOSE[2]], [0.05, 0.022, 0.03]), 0.02);
      },
      k: 0.01, skin: () => ({ marks: [0, 0, 1], fur: 0, way: [0, -1, 0] }), bones: () => [[BONE.head, 1]],
    },
  },
  // the hips are zero, the chest is above
  torso: {
    low: [-0.5, -0.48, -0.5], high: [0.5, 0.78, 0.5], step: 0.03,
    part: {
      at: (x, y, z) => melt(stick(x, y, z, [0, 0, 0], [0, 0.4, 0.01], 0.355, 0.258), egg(x, y, z, [0, -0.02, 0.02], [0.375, 0.335, 0.36]), 0.1),
      k: 0.1,
      skin(x, y, z) {
        const round = Math.abs(Math.atan2(x, -z));
        const light = smooth(2.3, 2.52, round + 0.04 * Math.sin(y * 44));
        const stripe = max(stroke(round, y, [0, -1], [0, 1], 0.1, 0.1, 0.05), ...[[0.47, 1.5], [0.27, 1.75], [0.07, 1.8], [-0.13, 1.5]].map(([t, w]) => stroke(round, y, [0.34, t], [w, t - 0.07], 0.034, 0.008, 0.022)));
        return { marks: [stripe * (1 - light), light, 0], fur: 0.036 + 0.028 * light * smooth(0.1, 0.45, y), way: [x * 0.2, -1, 0.1] };
      },
      bones: (_, y) => chain(BONE.hips, y / LONG.spine, 2, 0.85),
    },
  },
  // from the shoulder straight down
  arm: {
    low: [-0.22, -0.64, -0.24], high: [0.22, 0.18, 0.3], step: 0.02,
    part: {
      at: (x, y, z) => melt(Math.min(stick(x, y, z, [0, 0, 0], [0, -LONG.arm, 0], 0.135, 0.112), stick(x, y, z, [0, -LONG.arm, 0], [0, -LONG.arm - LONG.fore, 0], 0.112, 0.1)), paw(x, y + LONG.arm + LONG.fore, z - 0.01, 0.13, 0.15), 0.05),
      k: 0.05,
      skin(x, y, z) {
        const w = LONG.arm + LONG.fore;
        const light = smooth(-0.385, -0.42, y + 0.012 * Math.sin(Math.atan2(x, z) * 9));
        const stripe = max(bell(y + 0.05, 0.03), bell(y + 0.18, 0.026), bell(y + 0.3, 0.022)) * smooth(-0.07, 0.05, x);
        const pink = pads(x, y + w, z - 0.01, 0.13, 0.15);
        return { marks: [stripe * (1 - light), light * (1 - pink), pink], fur: mix(mix(0.034, 0.02, light), 0, pink), way: [0, -1, 0.25 + light] };
      },
      bones: (_, y) => chain(BONE.armL, y > -LONG.arm - LONG.fore + 0.03 ? -y / LONG.arm : 2.2, 3, 0.3),
    },
  },
  // the haunch, from the hip straight down
  leg: {
    low: [-0.3, -0.58, -0.36], high: [0.3, 0.3, 0.36], step: 0.022,
    part: {
      at: (x, y, z) => {
        const shin = stick(x, y, z, [0, -LONG.thigh, 0], [0, -LONG.thigh - LONG.shin, 0], 0.12, 0.09);
        return melt(melt(egg(x, y, z, [0, -0.045, 0], [0.185, 0.265, 0.255]), shin, 0.09), paw(x, y + LONG.thigh + LONG.shin, z - 0.055, 0.122, 0.165), 0.05);
      },
      k: 0.05,
      skin(x, y, z) {
        const light = smooth(-0.325, -0.36, y + 0.012 * Math.sin(Math.atan2(x, z) * 9));
        const stripe = max(...[0.12, -0.02, -0.16].map((t) => stroke(z, y, [-0.26, t - 0.03], [0.12, t + 0.03], 0.034, 0.006, 0.022))) * smooth(0.02, 0.1, x);
        const pink = pads(x, y + LONG.thigh + LONG.shin, z - 0.055, 0.122, 0.165);
        return { marks: [stripe * (1 - light), light * (1 - pink), pink], fur: mix(mix(0.036, 0.02, light), 0, pink), way: [0, -1, -0.25 + 1.2 * light] };
      },
      bones: (_, y) => chain(BONE.thighL, y > -LONG.thigh - LONG.shin + 0.03 ? clamp((-y - 0.02) / LONG.thigh, 0, 3) : 2.2, 3, 0.35),
    },
  },
  // straight up
  tail: {
    low: [-0.2, -0.14, -0.2], high: [0.2, 1.16, 0.2], step: 0.026,
    part: {
      at: (x, y, z) => { const t = clamp(y, 0, 0.94); return span(x, y - t, z) - mix(0.092, 0.122, smooth(0, 0.75, t)); },
      k: 0.05,
      skin(x, y, z) {
        const rag = 0.016 * Math.sin(Math.atan2(x, z) * 7) + 0.01 * Math.sin(Math.atan2(x, z) * 13 + 1);
        const light = smooth(0.8, 0.835, y + rag);
        return { marks: [max(...[0.13, 0.33, 0.53, 0.72].map((t, i) => smooth(0.05 + i * 0.005, 0.032 + i * 0.005, Math.abs(y + rag * 0.7 - t)))) * (1 - light), light, 0], fur: 0.05, way: [0, 1, 0] };
      },
      bones: (_, y) => chain(BONE.tail, clamp(y / LONG.tail, 0, TAIL - 0.01), TAIL, 0.5),
    },
  },
};

const TOES = [[-0.68, 0.5], [-0.25, 0.76], [0.25, 0.76], [0.68, 0.5]] as const;
/** A paw with four toes. `w` is half as wide as it is, `l` half as long. */
function paw(x: number, y: number, z: number, w: number, l: number) {
  const h = 0.09;
  let d = egg(x, y, z, [0, 0, 0], [w, h, l]);
  for (const [a, b] of TOES) d = melt(d, egg(x, y, z, [a * w, -0.006, b * l], [0.345 * w, 0.84 * h, 0.4 * l]), 0.03);
  d = melt(d, egg(x, y, z, [0, -0.82 * h, -0.06 * l], [0.5 * w, 0.32 * h, 0.36 * l]), 0.012);
  for (const [a, b] of TOES) d = melt(d, egg(x, y, z, [a * w * 0.98, -0.68 * h, b * l * 1.08], [0.2 * w, 0.3 * h, 0.19 * l]), 0.008);
  return d;
}
/** The pink under it: a pad of three lobes and a bean on each toe. */
function pads(x: number, y: number, z: number, w: number, l: number) {
  const [u, v] = [Math.abs(x) / w, z / l];
  let d = Math.min(span(u / 0.34, (v - 0.02) / 0.3), span((u - 0.24) / 0.26, (v + 0.18) / 0.24));
  for (const [a, b] of TOES) d = Math.min(d, span((x / w - a * 0.98) / 0.21, (v - b * 1.08) / 0.2));
  return smooth(1.12, 0.94, d) * smooth(-0.058, -0.068, y);
}

/** Model it, one piece at a time, so that whoever asks can rest in between. */
export function* cat(fine = 1): Generator<void, Body> {
  const all: Body[] = [];
  const make = (name: keyof typeof PIECES) => { const { low, high, step, part } = PIECES[name]; return sculpt([part], low, high, step / fine); };
  all.push(make('head'));
  yield;
  all.push(make('nose'), make('torso'), make('tail'));
  yield;
  for (const name of ['arm', 'leg'] as const) {
    const right = make(name);
    // modelled as the left one's bones, seen from outside: x grows away from the body
    all.push(mirror(right, 0), shifted(right, 3));
    yield;
  }
  return gather(all);
}
/** The right side: as modelled, with its own bones. */
const shifted = (body: Body, by: number) => mirror({ ...mirror(body, 0) }, by);
/** For the lines of the whiskers: from the cheek outwards. */
export const WHISKERS: readonly (readonly [from: V3, to: V3, sag: number])[] = [-1, 1].flatMap((s) => ([
  [[0.4 * s, -0.245, 0.46], [0.9 * s, -0.2, 0.42], 0.045], [[0.41 * s, -0.3, 0.44], [0.86 * s, -0.36, 0.42], 0.05], [[0.37 * s, -0.35, 0.44], [0.74 * s, -0.47, 0.44], 0.045],
] as [V3, V3, number][]));
export const surface = head;
