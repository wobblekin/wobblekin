import assert from 'node:assert/strict';
import { test } from 'node:test';
import { characters } from '../src/lib/index.ts';
import { solidArt } from '../src/lib/solid/index.ts';
import { Instinct } from '../src/lib/solid/instinct.ts';
import { MOMENTS, Mood, PLAYS, posture } from '../src/lib/solid/acts.ts';
import type { Play } from '../src/lib/solid/acts.ts';
import { JOINTS, skeleton } from '../src/lib/solid/rig.ts';
import type { Doing, Sense, Stand } from '../src/lib/solid/instinct.ts';
import { STRIDE, model } from '../src/lib/solid/model.ts';

const SIZE = 96;
const room = { wide: 1400, high: 900 };
/** Runs it with a made-up pointer and looks at every step. */
function run(it: Instinct, seconds: number, pointer: (t: number, i: number) => Partial<Sense>, look: (s: Stand, t: number) => void = () => {}, hz = 60) {
  for (let i = 0; i < seconds * hz; i++) look(it.step(1 / hz, { x: 700, y: 450, scroll: 0, press: false, ...room, ...pointer(i / hz, i) }), i / hz);
  return it.at;
}
const awake = () => { const it = new Instinct(300, 450, { size: SIZE, seed: 0.3 }); run(it, 2, () => ({})); return it; };

test('it runs to the pointer, stops beside it and never covers it', () => {
  const it = new Instinct(100, 100, { size: SIZE });
  const end = run(it, 3, () => ({}));
  const far = Math.hypot(end.x - 700, end.y - 450);
  assert.ok(far > SIZE * 0.6 && far < SIZE * 1.4, `${far.toFixed(0)} px away`);
  assert.ok(end.doing === 'wait' || MOMENTS.includes(end.doing as Play), end.doing);
});

test('it moves smoothly: no jumps, and the same way at 30 and 144 frames a second', () => {
  const path = (t: number) => ({ x: 700 + 380 * Math.sin(t * 1.3), y: 450 + 250 * Math.sin(t * 2.1) });
  const ends = [30, 60, 144].map((hz) => {
    const it = new Instinct(400, 400, { size: SIZE });
    let [last, speed, worst] = [[it.at.x, it.at.y], 0, 0];
    run(it, 8, path, (s, t) => {
      const now = Math.hypot(s.x - last[0], s.y - last[1]) * hz;
      if (t > 1) worst = Math.max(worst, Math.abs(now - speed) * hz);
      [last, speed] = [[s.x, s.y], now];
    }, hz);
    assert.ok(worst < 14_000, `${hz} Hz: speed changes by ${worst.toFixed(0)} px/s²`);
    return it.at;
  });
  for (const e of ends) assert.ok(Math.hypot(e.x - ends[1].x, e.y - ends[1].y) < 12, 'the way depends on the frame rate');
});

test('a shaky hand does not make it fidget', () => {
  const it = awake();
  const [x, y] = [it.at.x, it.at.y];
  run(it, 3, (_, i) => ({ x: 700 + (i % 3) - 1, y: 450 + (i % 2) }), (s) => assert.ok(Math.hypot(s.x - x, s.y - y) < 1 && s.mood.stride < 0.05));
});

test('left alone it sits, then sleeps with its eyes shut, and wakes when the pointer moves', () => {
  const it = new Instinct(300, 450, { size: SIZE });
  const seen = new Set<Doing>();
  run(it, 18, () => ({}), (s) => seen.add(s.doing));
  assert.ok(seen.has('sit') && seen.has('sleep'));
  assert.ok(it.at.shut > 0.95 && it.at.asleep > 2);
  run(it, 2, () => ({ x: 1100 }), (s) => seen.add(s.doing));
  assert.ok(seen.has('wake') && it.at.shut < 0.1 && Math.abs(it.at.x - 1100) < SIZE * 1.4);
});

test('it strikes on a click, tumbles with the wheel and ends upright, and gets dizzy when shaken', () => {
  const it = awake();
  assert.equal(it.step(1 / 60, { x: 700, y: 450, scroll: 0, press: true, ...room }).doing, 'swat');
  run(it, 1, () => ({}));
  let most = 0;
  run(it, 4, (t) => ({ scroll: t < 0.4 ? 40 : 0 }), (s) => (most = Math.max(most, Math.abs(s.dip))));
  assert.ok(most > 3, 'it did not turn over');
  assert.ok(Math.abs(Math.sin(it.at.dip / 2)) < 0.1, 'it ended on its head');
  const seen = new Set<Doing>();
  run(it, 1.6, (t) => ({ x: 700 + 120 * Math.sin(t * 26) }), (s) => seen.add(s.doing));
  assert.ok(seen.has('dizzy'));
  const calm = new Set<Doing>();
  run(awake(), 20, (t) => ({ x: 700 + 300 * Math.sin(t * 1.7) + 90 * Math.sin(t * 3.1) }), (s) => calm.add(s.doing));
  assert.ok(!calm.has('dizzy'), 'ordinary moving is not shaking');
});

test('nothing it is told can break it', () => {
  let seed = 7;
  const any = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const gait of ['walk', 'hop', 'fly', 'drive'] as const) {
    const it = new Instinct(0, 0, { size: SIZE, gait });
    for (let i = 0; i < 20_000; i++) {
      const s = it.step(any() < 0.02 ? 3 : any() * 0.05, { x: any() * 1400, y: any() * 900, scroll: any() < 0.1 ? (any() - 0.5) * 4000 : 0, press: any() < 0.03, down: any() < 0.5, ...room });
      assert.ok(Object.values(s).every((v) => typeof v !== 'number' || Number.isFinite(v)) && Object.values(s.mood).flat().every((v) => typeof v === 'string' || typeof v === 'boolean' || Number.isFinite(v)));
      assert.ok(s.x > -SIZE && s.x < 1400 + SIZE && s.y > -SIZE && s.y < 900 + SIZE && s.tall > 0.5 && s.tall < 1.4 && Math.abs(s.heading) < 7);
    }
  }
});

test('a drawing from the side has a second side, and every drawing is as deep as a body', () => {
  for (const { id } of characters.filter((c) => c.group === 'Animals' || c.group === 'Birds')) {
    const art = solidArt(id);
    const { box, corners } = model(art, { build: 'puff', fat: 1, weight: 1 });
    assert.ok(box.z1 - box.z0 > (box.y1 - box.y0) * 0.3, `${id} is flat`);
    if (!art.side) continue;
    assert.ok(Math.abs(box.z0 + box.z1) < 1, `${id}: one side is not like the other`);
    // eyes, on both sides
    const [place, kind] = [new Float32Array(corners), new Int8Array(corners)];
    const eyes = [0, 0];
    for (let i = 0; i < corners.byteLength / STRIDE; i++) if (kind[i * STRIDE + 15] === 2) eyes[place[i * 7 + 2] > 0 ? 0 : 1]++;
    assert.equal(eyes[0], eyes[1], id);
  }
});

test('far away it pounces and lands beside the pointer, and clicked again and again it is furious', () => {
  const it = awake();
  const far = { x: 1200, y: 300 };
  it.step(1 / 60, { ...far, scroll: 0, press: true, ...room });
  assert.equal(it.at.doing, 'pounce');
  let [high, hits] = [0, 0];
  run(it, 1, () => far, (s) => { high = Math.max(high, s.lift); if (s.hit < 0.1) hits++; });
  assert.ok(high > 0.3 && hits > 0, 'it did not leap, or hit nothing');
  assert.ok(Math.hypot(it.at.x - far.x, it.at.y - far.y) < SIZE * 1.4);
  const seen = new Set<Doing>();
  run(it, 1.2, (_, i) => ({ ...far, press: i % 12 === 0 }), (s) => seen.add(s.doing));
  assert.ok(seen.has('fury'));
});

test('stroked it cuddles and stays, held it hugs, and left alone it finds something to do', () => {
  const it = awake();
  const [x, y] = [it.at.x, it.at.y];
  const seen = new Set<Doing>();
  run(it, 3, (t) => ({ x: x + 30 * Math.sin(t * 7), y }), (s) => seen.add(s.doing));
  assert.ok(seen.has('cuddle') && it.at.mood.love > 0.5 && Math.hypot(it.at.x - x, it.at.y - y) < SIZE * 0.4);
  const tight = awake();
  run(tight, 2, () => ({ down: true }));
  assert.ok(tight.at.mood.hug > 0.9 && tight.at.doing === 'hug');
  const alone = new Instinct(300, 450, { size: SIZE, seed: 0.3 });
  const did = new Set<Doing>();
  run(alone, 13, () => ({}), (s) => did.add(s.doing));
  assert.ok(MOMENTS.filter((m) => did.has(m)).length >= 2, [...did].join());
});

test('every drawing has a skeleton that holds together, whatever it does', () => {
  for (const c of characters.filter((k) => !k.tall)) {
    const { rig, corners, count } = model(solidArt(c.id), { build: 'puff', fat: 1, weight: 1 });
    const joints = new Uint8Array(corners);
    for (let v = 0; v < count; v++) assert.ok(joints[v * STRIDE + 24] < JOINTS.length && joints[v * STRIDE + 25] < JOINTS.length, c.id);
    for (const play of Object.keys(PLAYS) as Play[]) {
      const mood = Object.assign(new Mood(), { play, t: 0.5, clock: 2, cuddle: 0.5, sit: 0.5, stride: 0.5 });
      const all = skeleton(rig, posture(mood, rig, 170).pose);
      assert.ok(all.every((n) => Number.isFinite(n) && Math.abs(n) < 2000), `${c.id}: ${play}`);
    }
  }
});

test('animals that face you have arms, feet, a neck and a mouth', () => {
  for (const id of ['cat', 'dog', 'bear', 'fox', 'tiger', 'cow', 'monkey', 'husky']) {
    const { rig } = model(solidArt(id), { build: 'puff', fat: 1, weight: 1 });
    assert.deepEqual([rig.has.arms, rig.arms.length, rig.feet.length, rig.has.head, rig.has.mouth], ['limb', 2, 2, true, true], id);
  }
});
