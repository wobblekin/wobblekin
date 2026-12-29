import assert from 'node:assert/strict';
import { test } from 'node:test';
import { engine } from '../scripts/engine.ts';
import { Mood, PLAYS, able, suits } from '../src/lib/solid/acts.ts';
import { Instinct } from '../src/lib/solid/instinct.ts';
import { PLUME, PRIMARIES } from '../src/lib/pets/bird.ts';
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
    sound(all.filter((m) => m[10] > -50), when); // what is not there lies far away
    // a leg ends where its paw begins, and nothing goes far below the ground; a snail has neither
    if (kind.bird) {
      for (const [shin, foot, i] of [[BONE.shinL, BONE.footL, 2], [BONE.shinR, BONE.footR, 3]] as const) {
        assert.ok(far(reach(all[shin], 0, -kind.bird.leg[1], 0), [...all[foot]].slice(9)) < 1e-3, `${when}: a foot came off`);
        assert.ok(stance.paws[i][1] > 0.03, `${when}: a foot in the ground`);
      }
    } else if (kind.rest !== 'SLUG') {
      for (const [arm, paw, long] of [[BONE.foreL, BONE.pawL, LONG.fore], [BONE.foreR, BONE.handR, LONG.fore], [BONE.shinL, BONE.footL, LONG.shin], [BONE.shinR, BONE.footR, LONG.shin]] as const) assert.ok(far(reach(all[arm], 0, -long, 0), [...all[paw]].slice(9)) < 1e-3, `${when}: a paw came off`);
      for (const p of stance.paws) assert.ok(p[1] > 0.03, `${when}: a paw in the ground`);
    }
    assert.ok([...face.open, face.mouth, face.pupil].every((v) => v >= 0 && v < 1.6), `${when}: face`);
  }
});
// a blow is quick, but the body never jerks
test('they go from one stance to the next without a jump', () => {
  for (const id of ['cat', 'bear', 'giraffe', 'sleepy-cat', 'snail', 'elephant', 'bat', 'sparrow', 'penguin', 'swan', 'peacock']) for (const play of Object.keys(PLAYS) as Play[]) {
    const kind = KINDS[id];
    let last: Frame[] | null = null;
    // the hand at the end of a long wing goes further for the same turn
    const long = Math.max(1, kind.bird?.wing.size ?? 1);
    const hand = (play === 'fury' ? 0.75 : 0.45) * long;
    const frames = Math.round(PLAYS[play][0] * 60);
    for (let i = 0; i <= frames + 1; i++) {
      const t = i / frames;
      const now = bones(posed(Object.assign(new Mood(), t < 1 ? { play, t, clock: 2 + i / 60 } : { clock: 2 + i / 60 }), kind).stance, kind, starts(kind));
      if (last) for (const [b, most] of [[BONE.head, 0.12], [BONE.hips, 0.12], [BONE.pawL, hand], [BONE.handR, hand], [BONE.footL, 0.2]] as const) assert.ok(far([...now[b]].slice(9), [...last[b]].slice(9)) < most, `${id} ${play} at ${t.toFixed(2)}: bone ${b} jumps`);
      last = now;
    }
  }
});
test('a bird takes off, hangs in the air and comes down', () => {
  const mood = new Mood();
  const step = (seconds: number) => { for (let i = 0; i < seconds * 60; i++) mood.step(1 / 60); };
  const high = (id: string) => { const { stance, whole } = posed(mood, KINDS[id]); return bones(stance, KINDS[id], starts(KINDS[id]))[BONE.hips][10] + whole.lift; };
  const stood = high('duck');
  mood.aloft = true;
  step(1);
  assert.equal(mood.air, 1);
  assert.ok(high('duck') > stood + 0.3);
  // its wings go up and down, with a bone for every feather
  const tip = () => { const { stance } = posed(mood, KINDS.duck); return bones(stance, KINDS.duck, starts(KINDS.duck))[PLUME.quill + 4]; };
  const places = Array.from({ length: 30 }, () => (mood.step(1 / 60), tip()));
  assert.ok(Math.max(...places.map((m) => m[10])) - Math.min(...places.map((m) => m[10])) > 0.3);
  mood.aloft = false;
  step(1.2);
  assert.equal(mood.air, 0);
  assert.ok(Math.abs(high('duck') - stood) < 0.05);
});
test('feathers lie along the body when a wing is folded, and fan out when it opens', () => {
  const fan = (open: number) => {
    const { stance } = posed(new Mood(), KINDS.parrot);
    for (const w of stance.bird!.wings) [w[0], w[4]] = [open, 1];
    const all = bones(stance, KINDS.parrot, starts(KINDS.parrot));
    const way = (i: number) => [...all[PLUME.quill + i]].slice(3, 6);
    const [a, b] = [way(0), way(PRIMARIES - 1)];
    return Math.acos(a.reduce((s, v, i) => s + v * b[i], 0) / Math.hypot(...a) / Math.hypot(...b));
  };
  assert.ok(fan(0) < 0.6, `${fan(0)}`);
  assert.ok(fan(1) > 1.1, `${fan(1)}`);
});
test('penguins and ostriches stay on the ground, and nobody without wings is asked to fly', () => {
  for (const id of ['penguin', 'ostrich', 'chick', 'rooster']) assert.equal(KINDS[id].bird!.gait, 'walk');
  assert.equal(able('fly', 'walk'), 'flap');
  assert.equal(able('fly', 'fly'), 'fly');
  assert.ok(suits(able('fly')) && suits(able('perch')));
  const walk = new Instinct(100, 100, { wings: 'walk', seed: 0.3 });
  const fly = new Instinct(100, 100, { wings: 'fly', seed: 0.3 });
  let [most, least] = [0, 1];
  for (let i = 0; i < 90; i++) {
    const now = { x: 1200, y: 600, scroll: 0, press: false, wide: 1400, high: 800 };
    most = Math.max(most, walk.step(1 / 60, now).mood.air);
    least = Math.max(1 - fly.step(1 / 60, now).mood.air, i < 60 ? 0 : least * 0);
  }
  assert.equal(most, 0);
  assert.equal(least, 0);
  // it lands beside a pointer that rests
  for (let i = 0; i < 60 * 6; i++) fly.step(1 / 60, { x: 1200, y: 600, scroll: 0, press: false, wide: 1400, high: 800 });
  assert.equal(fly.at.mood.air, 0);
});
test('on the ground when it sits, stands and sleeps', () => {
  for (const name of ['SIT', 'STAND', 'CURL'] as const) for (const [, y] of STANCES[name].paws) assert.ok(y > 0.05 && y < 0.12, `${name}: a paw at ${y}`);
});
test(`copied code carries the animals' bodies only for an animal, and never all of them`, async () => {
  const [plain, fluffy] = await Promise.all([engine('chase'), engine('chase-fluffy')]);
  const furry = (from: string[]) => from.some((f) => f.endsWith('pets/groom.ts'));
  assert.equal(furry(plain.from), false);
  assert.equal(furry(fluffy.from), true);
  assert.ok(!fluffy.from.some((f) => /pets\/(kinds|birds)\.ts$/.test(f)));
  assert.ok(plain.code.length < fluffy.code.length * 0.75, `${plain.code.length} of ${fluffy.code.length}`);
});
