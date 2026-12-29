import assert from 'node:assert/strict';
import { test } from 'node:test';
import { engine } from '../scripts/engine.ts';
import { solidArt } from '../src/lib/solid/index.ts';
import { Mood, PLAYS } from '../src/lib/solid/acts.ts';
import type { Play } from '../src/lib/solid/acts.ts';
import { BONE, BONES, LONG, cat } from '../src/lib/pets/cat.ts';
import { STRIDE } from '../src/lib/pets/clay.ts';
import type { Body } from '../src/lib/pets/clay.ts';
import { PETS } from '../src/lib/pets/index.ts';
import { STANCES, bones, hold, reach } from '../src/lib/pets/pose.ts';
import type { Frame } from '../src/lib/pets/pose.ts';

const made = (() => { const it = cat(); for (;;) { const { done, value } = it.next(); if (done) return value as Body; } })();
const [places, small, bytes] = [new Float32Array(made.corners), new Int8Array(made.corners), new Uint8Array(made.corners)];
const at = (n: number) => [0, 1, 2].map((k) => places[(n * STRIDE) / 4 + k]);

test('the cat has a sound skin that faces outwards', () => {
  assert.ok(made.count > 15_000 && made.count < 45_000, `${made.count} corners`);
  let [wrong, lost] = [0, 0];
  for (const i of made.tris) if (i >= made.count) lost++;
  for (let n = 0; n < made.count; n++) if (!at(n).every((v) => Math.abs(v) < 2)) lost++;
  assert.equal(lost, 0);
  for (let i = 0; i < made.tris.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => at(made.tris[i + k]));
    const [e, g] = [b.map((v, k) => v - a[k]), c.map((v, k) => v - a[k])];
    const n = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
    if (n.reduce((s, v, k) => s + v * small[made.tris[i] * STRIDE + 12 + k], 0) < 0) wrong++;
  }
  assert.ok(wrong < made.tris.length / 3 / 500, `${wrong} triangles look inwards`);
});

test('every corner hangs on bones that exist, all of it, and left mirrors right', () => {
  const used = new Set<number>();
  for (let n = 0; n < made.count; n++) {
    let all = 0;
    for (let k = 0; k < 4; k++) {
      const share = bytes[n * STRIDE + 28 + k];
      all += share;
      if (share) used.add(bytes[n * STRIDE + 24 + k]);
    }
    assert.ok(Math.abs(all - 255) <= 3, `corner ${n} hangs on ${all} of 255`);
  }
  assert.deepEqual([...used].sort((a, b) => a - b), Array.from({ length: BONES }, (_, i) => i));
  const count = (b: number) => { let c = 0; for (let n = 0; n < made.count; n++) if (bytes[n * STRIDE + 24] === b) c++; return c; };
  assert.equal(count(BONE.pawL), count(BONE.handR));
  assert.equal(count(BONE.footL), count(BONE.footR));
});

const sound = (all: Frame[], what: string) => all.forEach((m, b) => assert.ok(m.every((v) => Number.isFinite(v) && Math.abs(v) < 4), `${what}: bone ${b}`));
const far = (a: readonly number[], b: readonly number[]) => Math.hypot(...a.map((v, i) => v - b[i]));
test('it holds together in every act, at every moment, on every side', () => {
  for (const play of [...Object.keys(PLAYS), ''] as (Play | '')[]) for (const hand of [-1, 1] as const) for (const stride of [0, 1]) for (let t = 0; t < 1; t += 0.04) {
    const mood = Object.assign(new Mood(), { play, t, hand, stride, clock: t * 9, phase: t * 7, run: t, look: [0.4 - t, t - 0.5], cuddle: play === 'cuddle' ? 1 : 0, hug: play === 'hug' ? 1 : 0, crouch: play === 'pounce' && t < 0.4 ? 1 : 0 });
    const { stance, face } = hold(mood);
    const all = bones(stance);
    sound(all, `${play} ${t.toFixed(2)}`);
    // a leg ends where its paw begins
    for (const [arm, paw, long] of [[BONE.foreL, BONE.pawL, LONG.fore], [BONE.foreR, BONE.handR, LONG.fore], [BONE.shinL, BONE.footL, LONG.shin], [BONE.shinR, BONE.footR, LONG.shin]] as const) assert.ok(far(reach(all[arm], 0, -long, 0), [...all[paw]].slice(9)) < 1e-3, `${play} ${t.toFixed(2)}: a paw came off`);
    // nothing goes far below the ground
    for (const p of stance.paws) assert.ok(p[1] > 0.03, `${play} ${t.toFixed(2)}: a paw in the ground`);
    assert.ok([...face.open, face.mouth, face.pupil].every((v) => v >= 0 && v < 1.6), `${play}: face`);
  }
});
// a blow is quick, but the body never jerks
test('it goes from one stance to the next without a jump', () => {
  for (const play of Object.keys(PLAYS) as Play[]) {
    let last: Frame[] | null = null;
    const frames = Math.round(PLAYS[play][0] * 60);
    for (let i = 0; i <= frames + 1; i++) {
      const t = i / frames;
      const now = bones(hold(Object.assign(new Mood(), t < 1 ? { play, t, clock: 2 + i / 60 } : { clock: 2 + i / 60 })).stance);
      if (last) for (const [b, most] of [[BONE.head, 0.12], [BONE.hips, 0.12], [BONE.pawL, play === 'fury' ? 0.75 : 0.45], [BONE.handR, play === 'fury' ? 0.75 : 0.45], [BONE.footL, 0.2]] as const) assert.ok(far([...now[b]].slice(9), [...last[b]].slice(9)) < most, `${play} at ${t.toFixed(2)}: bone ${b} jumps`);
      last = now;
    }
  }
});
test('on the ground when it sits, stands and sleeps', () => {
  for (const name of ['SIT', 'STAND', 'CURL'] as const) for (const [, y] of STANCES[name].paws) assert.ok(y > 0.05 && y < 0.12, `${name}: a paw at ${y}`);
});
test('whoever is listed has a drawing too', () => {
  for (const id of PETS) assert.equal(solidArt(id).pet, id);
  assert.equal(solidArt('duck').pet, undefined);
});
test('copied code carries the fur only for who asked for it', async () => {
  const [plain, fluffy] = await Promise.all([engine('chase'), engine('chase-fluffy')]);
  const furry = (from: string[]) => from.some((f) => f.endsWith('pets/cat.ts'));
  assert.equal(furry(plain.from), false);
  assert.equal(furry(fluffy.from), true);
  assert.ok(plain.code.length < fluffy.code.length * 0.75, `${plain.code.length} of ${fluffy.code.length}`);
});
