import assert from 'node:assert/strict';
import { test } from 'node:test';
import { engine } from '../scripts/engine.ts';
import { Mood, PLAYS } from '../src/lib/solid/acts.ts';
import type { Play } from '../src/lib/solid/acts.ts';
import { BONE, LONG, starts } from '../src/lib/pets/body.ts';
import type { Kind } from '../src/lib/pets/body.ts';
import { KINDS } from '../src/lib/pets/kinds.ts';
import { STANCES, bones, hold, reach } from '../src/lib/pets/pose.ts';
import type { Extra, Frame } from '../src/lib/pets/pose.ts';

const CALM = { dizzy: false, shut: 0 } satisfies Extra;
const posed = (mood: Mood, kind: Kind) => hold(mood, CALM, kind);
const sound = (all: Frame[], what: string) => all.forEach((m, b) => assert.ok(m.every((v) => Number.isFinite(v) && Math.abs(v) < 4), `${what}: bone ${b}`));
const far = (a: readonly number[], b: readonly number[]) => Math.hypot(...a.map((v, i) => v - b[i]));
test('every animal holds together in every act, at every moment, on every side', () => {
  for (const [id, kind] of Object.entries(KINDS)) for (const play of [...Object.keys(PLAYS), ''] as (Play | '')[]) for (const hand of [-1, 1] as const) for (const stride of [0, 1]) for (let t = 0; t < 1; t += id === 'cat' ? 0.04 : 0.13) {
    const mood = Object.assign(new Mood(), { play, t, hand, stride, clock: t * 9, phase: t * 7, run: t, look: [0.4 - t, t - 0.5], cuddle: play === 'cuddle' ? 1 : 0, hug: play === 'hug' ? 1 : 0, crouch: play === 'pounce' && t < 0.4 ? 1 : 0 });
    const { stance, face } = posed(mood, kind);
    const all = bones(stance, kind, starts(kind));
    const when = `${id} ${play} ${t.toFixed(2)}`;
    sound(all, when);
    // a leg ends where its paw begins, and nothing goes far below the ground; a snail has neither
    if (kind.rest !== 'SLUG') {
      for (const [arm, paw, long] of [[BONE.foreL, BONE.pawL, LONG.fore], [BONE.foreR, BONE.handR, LONG.fore], [BONE.shinL, BONE.footL, LONG.shin], [BONE.shinR, BONE.footR, LONG.shin]] as const) assert.ok(far(reach(all[arm], 0, -long, 0), [...all[paw]].slice(9)) < 1e-3, `${when}: a paw came off`);
      for (const p of stance.paws) assert.ok(p[1] > 0.03, `${when}: a paw in the ground`);
    }
    assert.ok([...face.open, face.mouth, face.pupil].every((v) => v >= 0 && v < 1.6), `${when}: face`);
  }
});
// a blow is quick, but the body never jerks
test('they go from one stance to the next without a jump', () => {
  for (const id of ['cat', 'bear', 'giraffe', 'sleepy-cat', 'snail', 'elephant', 'bat']) for (const play of Object.keys(PLAYS) as Play[]) {
    const kind = KINDS[id];
    let last: Frame[] | null = null;
    const frames = Math.round(PLAYS[play][0] * 60);
    for (let i = 0; i <= frames + 1; i++) {
      const t = i / frames;
      const now = bones(posed(Object.assign(new Mood(), t < 1 ? { play, t, clock: 2 + i / 60 } : { clock: 2 + i / 60 }), kind).stance, kind, starts(kind));
      if (last) for (const [b, most] of [[BONE.head, 0.12], [BONE.hips, 0.12], [BONE.pawL, play === 'fury' ? 0.75 : 0.45], [BONE.handR, play === 'fury' ? 0.75 : 0.45], [BONE.footL, 0.2]] as const) assert.ok(far([...now[b]].slice(9), [...last[b]].slice(9)) < most, `${id} ${play} at ${t.toFixed(2)}: bone ${b} jumps`);
      last = now;
    }
  }
});
test('on the ground when it sits, stands and sleeps', () => {
  for (const name of ['SIT', 'STAND', 'CURL'] as const) for (const [, y] of STANCES[name].paws) assert.ok(y > 0.05 && y < 0.12, `${name}: a paw at ${y}`);
});
test(`copied code carries the animals' bodies only for an animal, and never all of them`, async () => {
  const [plain, fluffy] = await Promise.all([engine('chase'), engine('chase-fluffy')]);
  const furry = (from: string[]) => from.some((f) => f.endsWith('pets/groom.ts'));
  assert.equal(furry(plain.from), false);
  assert.equal(furry(fluffy.from), true);
  assert.ok(!fluffy.from.some((f) => f.endsWith('pets/kinds.ts')));
  assert.ok(plain.code.length < fluffy.code.length * 0.75, `${plain.code.length} of ${fluffy.code.length}`);
});
