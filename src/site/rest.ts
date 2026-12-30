import { sections } from '../sections/index.ts';
import { STYLES } from '../lib/index.ts';
import { mountTile } from './card.ts';
import { alive, art } from './life.ts';
import { TILES } from './tiles.ts';

/** Brings the sections and drawings further down the home page to life. The links are there already, in the order of TILES. */
export function startRest(wall: Element) {
  TILES.forEach((t, i) => {
    const inside = wall.children[i].querySelector('span')!;
    if ('section' in t) {
      inside.inert = true;
      mountTile(inside, sections.find((s) => s.id === t.section)!, t.width);
    } else {
      inside.className = 'drawing';
      inside.innerHTML = t.styles.map((style) => art(t.drawing, { style, crop: !STYLES[style].full })).join('');
      alive(inside);
    }
  });
}
