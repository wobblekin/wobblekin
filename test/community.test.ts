import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { guests } from '../scripts/pages/site.ts';
import type { Spec } from '../src/lib/skill/make.ts';
import { entry, form } from '../src/lib/skill/share.ts';

// What people send in. When one of these fails on your pull request, the message says what to mend.

const HOME = new URL('../community/', import.meta.url);
const EXAMPLES = new URL('../skills/wobblekin-creature/examples/', import.meta.url);
const sent = readdirSync(HOME).filter((f) => f !== 'README.md');
const examples = readdirSync(EXAMPLES);

for (const file of sent) test(`community/${file} can be shown`, () => {
  assert.match(file, /\.json$/, 'only JSON files belong in community/');
  let spec: Spec;
  try { spec = JSON.parse(readFileSync(new URL(file, HOME), 'utf8')) as Spec; } catch (e) { return assert.fail(`it is not valid JSON: ${(e as Error).message}`); }
  const { id, errors } = entry(spec);
  assert.ok(!errors.length, `\n  ${errors.join('\n  ')}\n`);
  assert.equal(file, `${id}.json`, `the file has to be called ${id}.json, after its name`);
  assert.ok(!examples.includes(file), `there is a ${spec.name} already. Give yours a name of its own`);
});
test('all of them are on the page', () => {
  const all = guests();
  assert.deepEqual(all.map((g) => `${g.id}.json`), [...sent.sort(), ...examples.sort()]);
  for (const g of all) assert.ok(!g.options.includes('<') && !g.ground.includes('undefined'), g.id);
});
test('a creature is only let in when it is somebody’s own, and sound', () => {
  const good: Spec = { name: 'Test fox', base: 'fox', by: 'octo-cat', about: 'Has a blue coat', coat: { coat: '#3355ff' } };
  assert.deepEqual(entry(good).errors, []);
  const wrong: [own: object, says: RegExp][] = [
    [{ by: undefined }, /by: who made it/], [{ by: '@octocat' }, /by: is a name on GitHub/], [{ by: 'a" onclick="x' }, /by: is a name on GitHub/], [{ by: '-a' }, /by: /],
    [{ about: '<b>hi</b>' }, /about: is one plain sentence/], [{ about: 'a'.repeat(101) }, /about: /], [{ about: 7 }, /about: /],
    [{ name: 'Fox' }, /there is a Fox in the library/], [{ name: 'Main' }, /in the library already/], [{ coat: undefined }, /the same as fox/], [{ base: 'unicorn' }, /base: /],
    [{ tail: { long: 0.1, thick: [0.1, 0.1, 0.1], tint: '</script>' } }, /there is a < in it/],
    [{ add: { paint: { torso: Array.from({ length: 900 }, () => [1, 'b', 0, 0, 0.3, 0.2, 0.2, 0.2]) } } }, /KB of JSON/],
  ];
  for (const [own, says] of wrong) {
    const got = entry({ ...good, ...own } as Spec);
    assert.equal(got.kind, null, String(says));
    assert.match(got.errors.join('\n'), says);
  }
});
test('the form on GitHub is filled in, when an address has room for it', () => {
  const text = '{\n  "name": "A & B + 100% #1",\n  "base": "cat"\n}\n';
  const { full, empty } = form('a-b', text);
  assert.equal(empty, 'https://github.com/wobblekin/wobblekin/new/main/community?filename=a-b.json');
  const got = new URL(full!).searchParams;
  assert.equal(got.get('filename'), 'a-b.json');
  assert.equal(got.get('value'), text);
  const wide = JSON.stringify({ list: Array.from({ length: 700 }, (_, i) => i) }, null, 8);
  assert.deepEqual(JSON.parse(new URL(form('a', wide).full!).searchParams.get('value')!), JSON.parse(wide));
  assert.equal(form('a', JSON.stringify({ a: '"'.repeat(5000) })).full, null);
});
