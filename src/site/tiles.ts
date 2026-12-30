import type { StyleId } from '../lib/index.ts';

/** The first thing on the home page: small creatures, alive, and large ones, which are two places wide and a picture. */
export type Friend = { small: string } | { large: string };
export const FRIENDS: Friend[] = [
  { small: 'cat' }, { large: 'dragon' },
  { small: 'octopus' }, { small: 'red-panda' }, { small: 'hummingbird' },
  { large: 'lion' }, { small: 'bee' },
  { small: 'penguin' }, { small: 'fox' }, { small: 'pufferfish' },
  { small: 'owl' }, { large: 'phoenix' },
];

/** The rest of the library, further down: a live section laid out for a window `width` pixels wide, or one drawing in a few materials. */
export type Tile = { section: string; width: number } | { drawing: string; styles: StyleId[] };
export const TILES: Tile[] = [
  { section: 'hero-wallet', width: 1440 }, { drawing: 'fox', styles: ['patch', 'tile', 'neon', 'biscuit', 'stitch', 'pin', 'glass', 'riso'] }, { section: 'sign-up-spot', width: 1440 },
  { section: 'cta-spot', width: 1200 }, { section: 'hero-rails', width: 1440 }, { section: 'footer-horizon', width: 1440 },
];
