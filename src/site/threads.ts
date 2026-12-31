import { helpers } from '../lib/solid/index.ts';
import type { Kind } from '../lib/pets/body.ts';
import type { Body } from '../lib/pets/clay.ts';

/** Threads that model the animals, started when the first one is asked for. Each takes the next job as soon as it is free. */
type Job = { ask: [Kind, number]; rank: () => number; done: (b: Body) => void; fail: (e: unknown) => void };
const [idle, jobs]: [Worker[], Job[]] = [[], []];
let threads = 0;
function next() {
  if (!jobs.length) return;
  if (!idle.length && threads < Math.min(4, Math.max(1, (navigator.hardwareConcurrency || 4) - 2))) (threads++, idle.push(new Worker(new URL('./modeller.ts', import.meta.url), { type: 'module' })));
  const worker = idle.pop();
  if (!worker) return;
  const { ask, done, fail } = jobs.splice(jobs.reduce((a, j, i) => (j.rank() < jobs[a].rank() ? i : a), 0), 1)[0];
  worker.onmessage = ({ data }) => (idle.push(worker), next(), done(data));
  worker.onerror = (e) => (e.preventDefault(), next(), fail(e));
  worker.postMessage(ask);
  next();
}
if (typeof Worker === 'function') helpers((kind, fine, rank) => new Promise((done, fail) => (jobs.push({ ask: [kind, fine], rank, done, fail }), next())));
