import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { HOME, files } from '../scripts/skill.ts';
import { KINDS } from '../src/lib/pets/kinds.ts';
import { WEAR, artOf, idOf, make } from '../src/lib/skill/make.ts';
import type { Spec } from '../src/lib/skill/make.ts';
import { unpack } from '../src/lib/solid/pack.ts';

const read = (name: string) => readFileSync(new URL(name, HOME), 'utf8');
const TOOL = fileURLToPath(new URL('scripts/creature.mjs', HOME));
const run = (...args: string[]) => spawnSync(process.execPath, [TOOL, ...args], { encoding: 'utf8' });

test('nothing in the library is called wrong, and it keeps its size', () => {
  for (const [id, kind] of Object.entries(KINDS)) {
    const made = make({ name: id, base: id });
    assert.deepEqual(made.errors, [], id);
    assert.deepEqual(made.warnings, [`it is the same as ${id}. Give it a coat, a face or shapes of its own`], id);
    assert.equal(made.kind!.tall, kind.tall, id);
    assert.equal(made.kind!.wide, kind.wide, id);
  }
});
test('the examples are in order, and can be drawn', () => {
  for (const file of readdirSync(new URL('examples/', HOME))) {
    const made = make(JSON.parse(read(`examples/${file}`)) as Spec);
    assert.deepEqual([made.errors, made.warnings], [[], []], file);
    assert.equal(`${made.id}.json`, file);
    const art = unpack(JSON.parse(JSON.stringify(artOf(made.kind!))));
    assert.deepEqual(art.pet, made.kind);
    assert.ok(art.marks.length > 5 && art.marks.every((m) => m.pts.every(([x, y]) => x > 0 && x < 200 && y > 0 && y < 200)));
  }
});
test('what is written down is laid over the base', () => {
  const made = (own: object) => { const r = make({ name: 'Test', base: 'cat', ...own } as Spec); assert.deepEqual(r.errors, []); return r.kind!; };
  const { cat } = KINDS;
  const red = made({ coat: { coat: '#cc2222' } });
  assert.equal(red.coat.coat, '#cc2222');
  assert.equal(red.coat.light, cat.coat.light);
  assert.deepEqual(red.face, cat.face);
  assert.equal(made({ tail: null }).tail, undefined);
  assert.equal(made({ face: { nose: null } }).face.nose, undefined);
  assert.deepEqual(made({ ears: { roll: 0.2 } }).ears, { ...JSON.parse(JSON.stringify(cat.ears)), roll: 0.2 });
  // one part of the paint, and not the others
  const bare = made({ paint: { arm: [] } });
  assert.deepEqual(bare.paint!.arm, []);
  assert.deepEqual(bare.paint!.torso, JSON.parse(JSON.stringify(cat.paint!.torso)));
  const horn = ['s', 0, 0.42, 0.3, 0, 0.98, 0.48, 0.075, 0.012, 0.02, 4, 0];
  const horned = made({ add: { head: [horn], torso: [['e', 0, 0.2, -0.3, 0.1, 0.1, 0.1]] } });
  assert.deepEqual(horned.head, [...JSON.parse(JSON.stringify(cat.head)), horn]);
  assert.equal(horned.torso!.length, 3); // the usual two, and one more
  assert.ok(horned.tall > cat.tall + 0.1, 'it grew with its horn');
  const spotted = made({ add: { paint: { torso: [{ spots: 30, tint: 1, at: [0, 0.1, 0], size: [0.36, 0.45, 0.36], r: 0.07, where: 'back' }] } } });
  const more = spotted.paint!.torso!.length - cat.paint!.torso!.length;
  assert.ok(more > 8 && more < 30, `${more} spots`);
  for (const w of WEAR) assert.equal(made({ wear: [w] }).more!.length, 1, w);
  // and the library itself is left as it was
  assert.equal(KINDS.cat, cat);
  assert.equal(cat.coat.coat, '#fb992f');
});
test('every mistake is named, with the way to mend it', () => {
  const wrong: [own: object, says: RegExp][] = [
    [{ base: 'red fox' }, /Did you mean fox/],
    [{ base: 'constructor' }, /base: should be a creature from the library/],
    [{ name: '日本' }, /name: needs a name with at least one letter/],
    [{ name: 'A "b"' }, /name: cannot have quotes/],
    [{ colour: 'red' }, /colour: there is no such field/],
    [{ coat: { fur: '#ffffff' } }, /coat\.fur: there is no such field/],
    [{ coat: { coat: 'orange' } }, /six digits such as #ff9a45, not "orange"/],
    [{ head: [['x', 1, 2, 3]] }, /head\[0\]: no shape is called "x"/],
    [{ head: [['s', 0, 0, 0, 0.1]] }, /head\[0\]: "s" needs x y z  x y z  r r .* only 4 numbers/],
    [{ add: { head: [['e', 0, 0, 0.4, 0.1, 0.1, 0.1, 0.02, 9]] } }, /tint, a whole number from 0 to 5, not 9/],
    [{ paint: { belly: [] } }, /paint\.belly: there is no such field/],
    [{ paint: { torso: [[2, 'z', 1, 2, 3]] } }, /no way to paint is called "z"/],
    [{ paint: { torso: [{ spots: 900, tint: 1, at: [0, 0, 0], size: [1, 1, 1], r: 0.1 }] } }, /from 1 to 120/],
    [{ wear: ['toString'] }, /there is no toString/],
    [{ fur: [1, 1, 1] }, /fur: is between 0 and 0\.12/],
    [{ rest: 'sit' }, /rest: is SIT, PLOP/],
    [{ face: { eye: [1, 2] } }, /face\.eye: is 4 numbers/],
    [{ bird: { gait: 'fly' } }, /cat is not a bird/],
    [{ critter: { gait: 'swim' } }, /not a bug or a sea creature/],
    [{ add: { head: [['s', 0, 1.1, 0, 0, 1.4, 0, 0.05, 0.02]] } }, /floats beside the head/],
    [{ add: { torso: [['e', 0, -1.4, 0, 0.1, 0.1, 0.1]] } }, /floats beside the body/],
    [{ face: { eye: [1.2, 0, 0.1, 0.1] } }, /the eyes would not show/],
    [{ face: { mouth: [-1.5, 1, 0] } }, /face\.mouth: there is no head/],
    [{ add: { more: [{ bone: 'head', blobs: [['e', 0, 4, 0, 0.2, 0.2, 0.2]] }] } }, /reaches .* from the middle/],
    [{ add: { more: [{ bone: 'tail', blobs: [] }] } }, /bone is head, chest/],
  ];
  for (const [own, says] of wrong) {
    const made = make({ name: 'Test', base: 'cat', ...own } as Spec);
    assert.equal(made.kind, null, `${says} was let through`);
    assert.match(made.errors.join('\n'), says);
  }
  for (const what of [null, [], 'cat', 3, {}]) assert.ok(make(what as unknown as Spec).errors.length);
  assert.match(make({ name: 'Test', base: 'cat', face: { eye: [0.1, -0.085, 0.162, 0.182] } }).warnings.join(), /eyes overlap/);
  assert.equal(idOf('Zoë’s 2nd Panda!'), 'zoe-s-2nd-panda');
  assert.equal(idOf('3 cats'), 'creature-3-cats');
});
test('the tool writes a component for every framework, and nothing when there is a mistake', () => {
  const work = mkdtempSync(join(tmpdir(), 'skill-'));
  try {
    const spec = fileURLToPath(new URL('examples/corgi.json', HOME));
    const out = (name: string, ...more: string[]) => {
      const { status, stderr } = run('export', spec, '--out', join(work, name), ...more);
      assert.equal(status, 0, stderr);
      return readFileSync(join(work, name), 'utf8');
    };
    const react = out('Corgi.tsx', '--width', '120px');
    assert.match(react, /export default function Corgi\(props\)/);
    assert.match(react, /maxWidth: '120px'/);
    assert.match(react, /"shadow":true/);
    assert.match(out('Corgi.vue', '--format', 'vue'), /<script setup>/);
    const html = out('corgi.html', '--format', 'html', '--look', 'clay');
    assert.match(html, /<canvas id="corgi" role="img" aria-label="Corgi"/);
    assert.match(html, /"look":"clay"/);
    assert.equal(html.match(/<\/script/g)!.length, 1);
    assert.match(out('Follows.tsx', '--follow', '--size', '80'), /CorgiFollows[\s\S]*ready\.chase\(options\)/);

    writeFileSync(join(work, 'bad.json'), '{ "name": "Bad", "base": "cat", "fat": "very" }');
    const bad = run('export', join(work, 'bad.json'), '--out', join(work, 'Bad.tsx'));
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /fat: should be a number/);
    assert.ok(!readdirSync(work).includes('Bad.tsx'));
    writeFileSync(join(work, 'bad.json'), '{ "name": ');
    assert.match(run('check', join(work, 'bad.json')).stderr, /not valid JSON/);
    for (const args of [['export', spec, '--width', '1px"><script>'], ['export', spec, '--size', 'big'], ['export', spec, '--look', 'wood'], ['show', 'unicorn'], ['check', 'nowhere.json'], ['sing']]) assert.equal(run(...args).status, 1, args.join(' '));
  } finally {
    rmSync(work, { recursive: true });
  }
});
test('the instructions fit the tool', () => {
  const skill = read('SKILL.md');
  assert.match(skill, /^---\nname: wobblekin-creature\ndescription: .{80,1024}\nlicense: MIT\n---\n/);
  const help = run('--help').stdout;
  for (const [, option] of skill.matchAll(/`--([a-z]+)/g)) assert.ok(help.includes(`--${option}`), option);
  for (const [, link] of skill.matchAll(/(?:\(|`)((?:references|examples)\/[\w.-]+)/g)) assert.ok(read(link).length, link);
  const { base, ...unicorn } = JSON.parse(skill.match(/```json\n([\s\S]*?)```/)![1]) as Spec;
  assert.deepEqual(make({ base, ...unicorn }).errors, []);
  // the recipes can be used as they stand
  const recipes = read('references/format.md').match(/```jsonc\n([\s\S]*?)```/)![1];
  const [shapes, paint]: unknown[][] = [[], []];
  for (const [one] of recipes.matchAll(/\[[^\]]+\]/g)) { const list = JSON.parse(one) as unknown[]; (typeof list[0] === 'string' ? shapes : paint).push(list); }
  assert.ok(shapes.length > 6 && paint.length > 4);
  for (const s of shapes) assert.deepEqual(make({ name: 'Test', base: 'bear', add: { head: [s] } } as unknown as Spec).errors, [], JSON.stringify(s));
  assert.deepEqual(make({ name: 'Test', base: 'bear', add: { paint: { head: paint } } } as unknown as Spec).errors, []);
});
test('what the skill carries was built from this code: if not, run npm run skill', async () => {
  for (const [name, text] of Object.entries(await files())) assert.ok(read(name) === text, `${name} is out of date`);
});
