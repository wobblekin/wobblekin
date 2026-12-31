import { KINDS } from '../pets/kinds.ts';
import { make } from './make.ts';
import type { Report, Spec } from './make.ts';

// The page with everybody's creatures: https://wobblekin.hritikkumar.me/community/
// The same rules are applied before somebody sends one in, and to every pull request (test/community.test.ts).

/** GitHub's own page for a new file there. Whoever cannot write to the repository gets a copy of it and a pull request, without leaving the browser. */
const SPOT = 'https://github.com/wobblekin/wobblekin/new/main/community';
/** GitHub refuses addresses that are a little longer than this. */
const ROOM = 6000;
/** What the page itself uses for its own places. */
const TAKEN = ['main', 'said', 'add-yours'];

/** A creature with everything that keeps it from being shown on the page. */
export function entry(spec: Spec): Report {
  const made = make(spec);
  const { id } = made;
  if (!made.kind) return made;
  const wrong = [...made.warnings];
  if (!spec.by) wrong.push('by: who made it? Their name on GitHub');
  if (Object.hasOwn(KINDS, id) || TAKEN.includes(id)) wrong.push(`name: there is a ${spec.name} in the library already. Give yours a name of its own`);
  const text = JSON.stringify(spec);
  if (text.length > 20_000) wrong.push(`it is ${Math.round(text.length / 1000)} KB of JSON, and 20 is the most. Leave out what is the same as in the base`);
  if (text.includes('<')) wrong.push('there is a < in it');
  return { ...made, kind: wrong.length ? null : made.kind, errors: wrong, warnings: [] };
}
/** The address of the form with the file in it, and one without for files that are too long. `text` is tried first, then the same without its spaces. */
export function form(id: string, text: string): { full: string | null; empty: string } {
  const empty = `${SPOT}?filename=${id}.json`;
  const whole = (t: string) => `${empty}&value=${encodeURIComponent(t).replace(/%(2C|3A|5B|5D)/g, decodeURIComponent)}`;
  return { empty, full: [text, `${JSON.stringify(JSON.parse(text))}\n`].map(whole).find((u) => u.length < ROOM) ?? null };
}
