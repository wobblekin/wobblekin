import './fonts.ts';
import './visits.ts';
import './style.css';
import './home.css';
import { nameOf, play, quiet, startLife } from './life.ts';
import { recall, release, solid } from './solids.ts';
import { FRIENDS } from './tiles.ts';
import { $, calm, whenNear } from './ui.ts';

startLife();

// The links and their pictures are in the page already, in this order (scripts/pages/site.ts): this brings them to life
const small = FRIENDS.flatMap((f) => ('small' in f ? [f.small] : []));
if (document.createElement('canvas').getContext('webgl2')) {
  FRIENDS.forEach((f, i) => {
    if (!('small' in f)) return;
    const link = $('wall').children[i];
    whenNear(link, () => {
      const host = document.createElement('span');
      const it = solid(host, f.small, 'fluffy', { drag: false, poke: false });
      link.append(host);
      // its picture stands in until it is modelled: the first frame gives the canvas its size
      const drawn = new MutationObserver(() => {
        drawn.disconnect();
        link.setAttribute('data-live', '');
      });
      drawn.observe(host.firstElementChild!, { attributes: true, attributeFilter: ['width', 'height'] });
      link.addEventListener('pointerenter', (e) => (e as PointerEvent).pointerType === 'mouse' && !quiet() && it.poke());
    });
  });
  letOneLoose();
}

/** The button that sends a creature after the pointer, a different one each time. It needs a mouse to follow. */
function letOneLoose() {
  const button = $('loose');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  let next = 0;
  let out = false;
  const home = () => {
    recall();
    out = false;
    button.textContent = 'Let one follow you';
  };
  const offer = () => {
    button.hidden = calm.matches || !mouse.matches;
    if (button.hidden && out) home();
  };
  button.addEventListener('click', () => {
    if (out) return home();
    play();
    const id = small[next++ % small.length];
    release(id, 'fluffy', { size: 128 });
    out = true;
    button.textContent = `Send the ${nameOf(id).toLowerCase()} home`;
  });
  for (const m of [calm, mouse]) m.addEventListener('change', offer);
  offer();
}

whenNear($('rest'), async () => (await import('./rest.ts')).startRest($('rest')));
