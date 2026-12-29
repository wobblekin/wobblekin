import assert from 'node:assert/strict';
import { test } from 'node:test';
import { solidArt } from '../src/lib/solid/index.ts';
import { pack, unpack } from '../src/lib/solid/pack.ts';
import { BONE, BONES, MOST, model } from '../src/lib/pets/body.ts';
import type { Kind } from '../src/lib/pets/body.ts';
import { STRIDE } from '../src/lib/pets/clay.ts';
import type { Body } from '../src/lib/pets/clay.ts';
import { PETS } from '../src/lib/pets/index.ts';
import { KINDS } from '../src/lib/pets/kinds.ts';

const make = (kind: Kind, fine: number) => { const it = model(kind, fine); for (;;) { const { done, value } = it.next(); if (done) return value as Body; } };
/** Fails unless its skin faces outwards and hangs on bones that exist, all of it. */
function sound(made: Body, what: string, bones = BONES) {
  const [places, small, bytes] = [new Float32Array(made.corners), new Int8Array(made.corners), new Uint8Array(made.corners)];
  const at = (n: number) => [0, 1, 2].map((k) => places[(n * STRIDE) / 4 + k]);
  for (let n = 0; n < made.count; n++) {
    assert.ok(at(n).every((v) => Math.abs(v) < 2.5), `${what}: corner ${n} is lost`);
    let all = 0;
    for (let k = 0; k < 4; k++) {
      const [bone, share] = [bytes[n * STRIDE + 24 + k], bytes[n * STRIDE + 28 + k]];
      all += share;
      assert.ok(!share || bone < bones, `${what}: no bone ${bone}`);
    }
    assert.ok(Math.abs(all - 255) <= 3, `${what}: corner ${n} hangs on ${all} of 255`);
  }
  // quills and wings are thin, so a few at their edges may
  let wrong = 0;
  for (let i = 0; i < made.tris.length; i += 3) {
    assert.ok(Math.max(made.tris[i], made.tris[i + 1], made.tris[i + 2]) < made.count, `${what}: a triangle without a corner`);
    const [a, b, c] = [0, 1, 2].map((k) => at(made.tris[i + k]));
    const [e, g] = [b.map((v, k) => v - a[k]), c.map((v, k) => v - a[k])];
    const n = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
    if (n.reduce((s, v, k) => s + v * small[made.tris[i] * STRIDE + 12 + k], 0) < 0) wrong++;
  }
  assert.ok(wrong < made.tris.length / 3 / 50, `${what}: ${wrong} of ${made.tris.length / 3} triangles look inwards`);
  return bytes;
}

for (const [id, kind] of Object.entries(KINDS)) test(`${id} has a sound body, smooth and out of bricks`, () => {
  const smooth = make(kind, 0.6);
  assert.ok(smooth.count > 2500 && smooth.count < (kind.bird ? 42_000 : 20_000), `${smooth.count} corners`);
  const bytes = sound(smooth, id, kind.bird || kind.critter ? MOST : BONES);
  // left mirrors right
  const count = (b: number) => { let c = 0; for (let n = 0; n < smooth.count; n++) if (bytes[n * STRIDE + 24] === b) c++; return c; };
  assert.equal(count(BONE.pawL), count(BONE.handR));
  assert.equal(count(BONE.footL), count(BONE.footR));
  sound(make(kind, 0), `${id} out of bricks`, kind.bird || kind.critter ? MOST : BONES);
});
test('a large body has more corners than a small one', () => {
  const large = make(KINDS.cat, 1);
  sound(large, 'cat');
  assert.ok(large.count > 15_000 && large.count < 45_000, `${large.count} corners`);
});
test('every animal has a body, and it travels with copied code', () => {
  for (const id of PETS) {
    const art = solidArt(id);
    assert.equal(art.pet, KINDS[id]);
    assert.equal(art.side, undefined, `${id} faces you, whichever way its drawing looks`);
    assert.deepEqual(unpack(JSON.parse(JSON.stringify(pack(art)))).pet, JSON.parse(JSON.stringify(KINDS[id])));
  }
  assert.equal(solidArt('truck').pet, undefined);
});
