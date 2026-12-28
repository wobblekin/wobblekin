import { bodyMotion, bodyPart } from '../motion.ts';
import { bounds } from '../geometry.ts';
import { artOf, characters } from '../index.ts';
import type { MotionId } from '../types.ts';
import type { Art } from './model.ts';
import type { Side } from './stance.ts';

export { SOLIDS } from './looks.ts';
export type { SolidId } from './looks.ts';
export { hold, mount, pointAt } from './stage.ts';
export type { Solid, SolidOptions } from './stage.ts';
export type { Art };
export { chase } from './chase.ts';
export type { ChaseOptions, Chaser } from './chase.ts';
export { pack, unpack } from './pack.ts';

/** Drawings made from the side, by the way they look. All others face you. */
const SIDES: [Side, string][] = [
  [-1, 'elephant sleepy-cat dinosaur crocodile capybara runner-dog duck toucan flamingo parrot robin pigeon rooster pelican hummingbird ostrich bee caterpillar whale fish narwhal shark seahorse dolphin angler train plane submarine'],
  [1, 'turtle snail swan cyclist runner car bus truck scooter tractor'],
];
const sideOf = new Map(SIDES.flatMap(([side, ids]) => ids.split(' ').map((id): [string, Side] => [id, side])));

/** The marks of a drawing, ready to be given a body. `motion` changes how all of it moves. */
export function solidArt(id: string, motion?: MotionId): Art {
  const marks = artOf(id);
  const c = characters.find((k) => k.id === id)!;
  const own = motion ?? bodyMotion(c);
  return { size: c.size, tall: c.tall, marks, side: sideOf.get(id), body: own && !c.tall ? bodyPart(own, bounds(marks.flatMap((k) => k.pts)), id) : undefined };
}
