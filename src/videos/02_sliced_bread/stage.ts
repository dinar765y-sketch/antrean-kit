// Staging for "the sliced bread bet". Interior shots happen in the FREE front area of the shop shell (x -1..3.6, z -1..1.2; the aisle
// shelves start at z -2.25 and the cameras stand at z <= 3.6); the workbench is at x 2.5 z -0.2. Street shots: near sidewalk (z 4.1..8.3),
// bakery door at x -7.35, sandwich board at x -5.2.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const DOOR: V3 = [-7.35, 1, 4.1], MACHINE: V3 = [2.5, 1.1, -0.2], WALK0 = -7, WALK1 = 4;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, L = s.len, at = (u: number) => Math.round(L * u), u = Math.min(1, Math.max(0, lf / Math.max(1, L))), P: PersonP[] = [], K: CarP[] = [];
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'hook':   // proud, talking to the viewer; shrugs worried on "ruin bread"
      P.push({who: 'magee', p: [0.9, 0, 0.9], ...seq(lf, [[0, 'present', 'proud'], [at(0.62), 'shrug', 'worried']]), gaze: 'cam', talk: true}); break;
    case 'idea':   // thinks, then the idea lands as the blades come down
      P.push({who: 'magee', p: [0.9, 0, 0.9], ...seq(lf, [[0, 'think', 'neutral'], [at(0.5), 'eureka', 'happy']]), gaze: MACHINE}); break;
    case 'fire':   // shock, slump, then fists up: he rebuilds
      P.push({who: 'magee', p: [0.9, 0, 0.9], ...seq(lf, [[0, 'bounce', 'shock'], [at(0.3), 'slump', 'sad'], [at(0.62), 'flex', 'angry']]), gaze: MACHINE}); break;
    case 'laugh':  // two bakers laugh at him (arms crossed -> belly laugh -> shrug), he shrinks
      P.push({who: 'magee', p: [0.4, 0, 1.1], ...seq(lf, [[0, 'idle', 'worried'], [at(0.55), 'slump', 'sad']])});
      P.push({who: 'oldman', p: [-0.8, 0, 0.2], ...seq(lf, [[0, 'cross', 'smug'], [24, 'bounce', 'grin'], [at(0.7), 'shrug', 'smug']]), talk: true});
      P.push({who: 'banker', p: [0.9, 0, -0.6], ...seq(lf, [[0, 'cross', 'smirk'], [36, 'bounce', 'grin'], [at(0.75), 'shrug', 'smug']]), talk: true}); break;
    case 'refuse': { // he walks the sidewalk; each baker shrugs him off as he passes
      const mx = WALK0 + (WALK1 - WALK0) * u; P.push({who: 'magee', p: [mx, 0, 7.0], ...seq(lf, [[0, 'tiredWalk', 'sad']]), dir: 1});
      for (const [who, bx] of [['oldman', -3.4], ['banker', 0.4], ['man', 3.4]] as [PersonP['who'], number][]) {
        const t = Math.max(2, Math.round((bx - WALK0) / (WALK1 - WALK0) * L) - 12);
        P.push({who, p: [bx, 0, 5.0], ...seq(lf, [[0, 'cross', 'smug'], [t, 'shrug', 'smug']]), gaze: [mx, 1, 7.0]}); }
      break; }
    case 'yes':    // the one baker who says yes
      P.push({who: 'magee', p: [0.0, 0, 0.9], ...seq(lf, [[0, 'present', 'neutral'], [at(0.4), 'cheer', 'happy']])});
      P.push({who: 'goldman', p: [1.2, 0, 0.9], ...seq(lf, [[0, 'idle', 'worried'], [at(0.35), 'proud', 'proud'], [at(0.7), 'flex', 'happy']])}); break;
    case 'july':   // the paper boy points at the board
      P.push({who: 'paperboy', p: [-6.8, 0, 5.4], ...seq(lf, [[0, 'present', 'happy'], [at(0.45), 'point', 'happy'], [at(0.75), 'cheer', 'grin']]), gaze: 'cam', talk: true}); break;
    case 'rush': { // a queue at the bakery door: impatient bounces, then everyone cheers as it opens
      const q: [PersonP['who'], number][] = [['shopper', -6.5], ['grandma', -5.4], ['woman', -4.3], ['kid', -3.2]];
      q.forEach(([who, x], i) => P.push({who, p: [x, 0, 6.4], ...seq(lf, [[0, 'idle', 'neutral'], [8 + i * 14, 'bounce', 'happy'], [at(0.62), 'cheer', 'grin']]), gaze: DOOR})); break; }
    case 'phones': // bakers shouting orders
      P.push({who: 'oldman', p: [-0.6, 0, 1.0], ...seq(lf, [[0, 'point', 'surprised']]), talk: true});
      P.push({who: 'banker', p: [0.6, 0, 1.0], ...seq(lf, [[10, 'cheer', 'grin']]), talk: true, gaze: 'cam'});
      P.push({who: 'man', p: [1.8, 0, 1.0], ...seq(lf, [[20, 'point', 'shock']]), talk: true}); break;
    case 'years':  // the pile grows, a shopper is proud
      P.push({who: 'woman', p: [0.9, 0, 0.9], ...seq(lf, [[0, 'idle', 'happy'], [at(0.5), 'proud', 'proud']]), gaze: MACHINE}); break;
    case 'lost':   // Bench in front of his closed bakery
      P.push({who: 'goldman', p: [-7.0, 0, 5.6], ...seq(lf, [[0, 'idle', 'sad'], [at(0.4), 'slump', 'sad']]), gaze: DOOR}); break;
    case 'end':    // one sliced loaf, two people who remember
      P.push({who: 'magee', p: [0.1, 0, 0.9], ...seq(lf, [[0, 'idle', 'happy']]), gaze: [1.95, 1.1, 0.05]});
      P.push({who: 'goldman', p: [1.3, 0, 0.9], ...seq(lf, [[0, 'idle', 'proud']]), gaze: [1.95, 1.1, 0.05]}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [] as MeterP[], things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
