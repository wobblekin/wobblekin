/** The types of drawing that are creatures: every one in them has a modelled body of its own (test/creatures.test.ts checks). */
export const HERDS = ['Animals', 'Birds', 'Bugs', 'Sea life'] as const;
export const isHerd = (type: string) => (HERDS as readonly string[]).includes(type);
/** Where one of them is in the creature editor. The dragon and its like have the plain names: there are two lions. */
export const herdLink = (id: string) => `creatures.html#fluffy-${id}`;
/** Wobblemate, the app that lets any of these creatures out on the desktop. Drawings that are not creatures are not in it. */
export const WOBBLEMATE = 'https://wobblemate.hritikkumar.me/';
export const herdStill = (id: string) => `creatures/fluffy/${id}.webp`;

/** The large creatures' names for the search box, which is on every page: the creatures themselves are far bigger. */
export const CREATURES = [
  ['phoenix', 'Phoenix', 'fire bird flame myth'], ['quetzal', 'Long-tailed bird', 'quetzal bird jungle feathers'], ['dragon', 'Dragon', 'fire wings myth scales'],
  ['goldfish', 'Goldfish', 'fish water sea bubbles'], ['snake', 'Snake', 'cobra reptile scales'], ['lion', 'Lion', 'cat mane roar savanna'], ['tiger', 'Tiger', 'cat stripes snow roar'],
] as const;
