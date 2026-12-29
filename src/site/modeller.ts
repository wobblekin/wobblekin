import { model } from '../lib/pets/body.ts';
import type { Kind } from '../lib/pets/body.ts';

// Models the bodies of the animals on another thread, so that the page stays smooth meanwhile.

addEventListener('message', ({ data: [kind, fine] }: MessageEvent<[Kind, number]>) => {
  const steps = model(kind, fine);
  for (;;) {
    const { done, value } = steps.next();
    if (done) return postMessage(value, { transfer: [value.corners, value.tris.buffer] });
  }
});
