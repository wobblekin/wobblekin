import './fonts.ts';
import './visits.ts';
import './style.css';
import './lair.css';
import { castState, hasCharacter, setGroup, setStyle, show, startCast, whenCastChanges } from './cast.ts';
import { HERDS, isHerd } from './creatures.ts';
import { startFind } from './find.ts';
import { BEASTS, MOVING, beastCode, lair } from './lair.ts';
import type { Lair } from './lair.ts';
import type { MovingFormat } from '../lib/moving.ts';
import { startLife } from './life.ts';
import { paintCode } from './code.ts';
import { solidList } from './solids.ts';
import { $, choices, copy, press, reveal, startDock } from './ui.ts';

// Two views: all the small creatures at once, or one large creature in its scene.

startLife();
startFind();
startDock();

// Links: creatures.html?type=Birds&style=clay#fluffy-owl for a small creature, #dragon for a large one, #dragon-2 for its third coat
const FLUFFY = 'fluffy-';
const read = () => {
  const hash = location.hash.slice(1);
  if (hash.startsWith(FLUFFY)) return { small: hash.slice(FLUFFY.length) };
  const [id, coat = '0'] = hash.split('-');
  return BEASTS.some((b) => b.id === id) ? { large: id, coat: Number(coat) || 0 } : {};
};
/** Set while the page follows an address, so that it does not write one. */
let reading = true;
let alone = false;
const at = (address: string) => reading || history.replaceState(null, '', address);
const TITLE = document.title;

/* ── The small ones ── */

const query = new URLSearchParams(location.search);
// Without WebGL they are drawn, and there is no other choice
const solid = !!document.createElement('canvas').getContext('webgl2');
const first = solid ? 'fluffy' : 'doodle';
startCast(HERDS, [solid ? 'solid' : 'drawn']);
setStyle((solid && solidList.find(([s]) => s === query.get('style'))?.[0]) || first);
setGroup(isHerd(query.get('type') ?? '') ? query.get('type')! : 'All');
const herdAddress = () => {
  const now = castState();
  const next = new URLSearchParams();
  if (now.group !== 'All') next.set('type', now.group);
  if (now.style !== first) next.set('style', now.style);
  return `${location.pathname}${next.size ? `?${next}` : ''}${now.id ? `#${FLUFFY}${now.id}` : ''}`;
};
whenCastChanges(() => alone || at(herdAddress()));
// before the button in the list does its own work
$('list').addEventListener('click', toHerd, { capture: true });

/* ── The large ones ── */

const [scene, turns, follows] = ['scene', 'turns', 'follows'].map((id) => $<HTMLInputElement>(id));
let format: MovingFormat = 'html';
let den: Lair | undefined;
const pressBeast = choices($('beasts'), BEASTS.map((b) => [b.id, b.name] as const), (id) => toBeast(id));
const kept = () => ({ coat: den!.coat(), backdrop: scene.checked, drag: turns.checked, follow: Number(follows.value) });

/** Shows one view. The black mark in the list is in one place only. */
function view(one: boolean) {
  alone = one;
  $('herd').hidden = one;
  $('solo').hidden = !one;
  $('canvas').classList.toggle('long', !one);
  if (one) for (const b of $('list').children) press(b, false);
  else pressBeast('');
}
function toHerd() {
  if (!alone) return;
  view(false);
  document.title = TITLE;
  for (const b of $('list').children) press(b, (b as HTMLElement).dataset.value === castState().group);
}
function toBeast(id: string, coat = 0) {
  view(true);
  scrollTo(0, 0);
  if (den) return den.pick(id, coat);
  den = lair($('lair'), id, coat, (b, coat) => {
    at(`${location.pathname}#${b.id}${coat ? `-${coat}` : ''}`);
    document.title = `${b.name} in 3D: Wobblekin`;
    pressBeast(b.id);
    reveal($('beasts').parentElement!);
    queueMicrotask(write);
  });
}
let turn = 0;
async function write() {
  if (!den) return;
  const mine = ++turn;
  $('copy').setAttribute('aria-label', `Copy ${MOVING[format]}`);
  const text = await beastCode(format, den.beast(), kept(), true);
  if (mine === turn) $('code').innerHTML = paintCode(text);
}
choices($('formats'), (Object.keys(MOVING) as MovingFormat[]).map((k) => [k, MOVING[k]] as const), (k) => {
  format = k;
  void write();
})(format);
for (const el of [scene, turns, follows]) el.addEventListener('input', () => {
  if (!den) return;
  const { backdrop, drag, follow } = kept();
  den.stage()?.set({ backdrop, drag, follow });
  $('lair').toggleAttribute('data-bare', !backdrop);
  void write();
});
$('copy').addEventListener('click', async () => den && copy(await beastCode(format, den.beast(), kept()), `Copied the ${den.beast().name.toLowerCase()} as ${MOVING[format]}`));

/* ── The address ── */

function follow() {
  reading = true;
  const { small, large, coat } = read();
  if (large) {
    $<HTMLDialogElement>('sheet').close();
    toBeast(large, coat);
  } else {
    toHerd();
    if (small && hasCharacter(small)) show(small);
  }
  reading = false;
}
follow();
void document.fonts.ready.then(() => (reveal($('list').parentElement!), reveal($('styles')))); // names change width when the font arrives
addEventListener('hashchange', follow);
