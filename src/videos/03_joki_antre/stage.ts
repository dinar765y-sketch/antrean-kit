// Staging for "Antrean Bayaran". Street: shop-house fronts at z 4.0; Rudi stands BEHIND his cart (cart centre x -4.5, z 5.8), customers queue in
// front of it along z 7.0 toward -x; the rival warung is at x 4 and its owner stands at (6.6, 7.4). Every full character keeps >= 1.0 m from the others.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const CART: V3 = [-4.5, 1.2, 5.8], STALL: V3 = [4, 1.2, 5.0], RUDI: V3 = [-2.85, 0, 5.3];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, L = s.len, at = (u: number) => Math.round(L * u), u = Math.min(1, Math.max(0, lf / Math.max(1, L))), P: PersonP[] = [];
  const queue = (ids: PersonP['who'][], acts: [number, PersonP['act'], PersonP['expr']][][]) => ids.forEach((who, i) => P.push({who, p: [-4.5 - i * 1.0, 0, 7.0], ...seq(lf, acts[i] as any), gaze: CART}));
  switch (s.name) {
    case 'hook':   // Rudi pays five people to queue: three full characters + two crowd figures (in the set)
      P.push({who: 'rudi', p: RUDI, ...seq(lf, [[0, 'present', 'proud'], [at(0.6), 'cheer', 'smug']]), gaze: 'cam', talk: true});
      queue(['joki1', 'joki2', 'joki3'], [[[0, 'cross', 'neutral'], [at(0.4), 'idle', 'smug']], [[0, 'cross', 'neutral'], [at(0.5), 'shrug', 'smug']], [[0, 'idle', 'neutral'], [at(0.6), 'cross', 'smug']]]); break;
    case 'setup': { // nobody stops: two passers-by walk past the cart, Rudi droops
      P.push({who: 'rudi', p: RUDI, ...seq(lf, [[0, 'idle', 'worried'], [at(0.5), 'slump', 'sad']]), gaze: 'cam'});
      P.push({who: 'ibu', p: [8 - 20 * u, 0, 6.8], ...seq(lf, [[0, 'walk', 'neutral']]), dir: -1});
      P.push({who: 'ojol', p: [-12 + 20 * u, 0, 7.8], ...seq(lf, [[0, 'walk', 'neutral']]), dir: 1}); break; }
    case 'idea':   // Rudi hands the first note to joki1
      P.push({who: 'rudi', p: RUDI, ...seq(lf, [[0, 'think', 'neutral'], [at(0.2), 'present', 'smug'], [at(0.7), 'proud', 'proud']]), gaze: [-4.5, 1.3, 6.4]});
      P.push({who: 'joki1', p: [-4.9, 0, 6.9], ...seq(lf, [[0, 'idle', 'neutral'], [at(0.65), 'cheer', 'happy']]), gaze: [-4.5, 1.3, 6.2]}); break;
    case 'effect': // day 1: two customers, day 2: eight (crowd figures in the set)
      P.push({who: 'rudi', p: RUDI, ...seq(lf, [[0, 'idle', 'surprised'], [at(0.45), 'cheer', 'happy']]), gaze: 'cam'});
      queue(['joki1', 'joki2', 'joki3'], [[[0, 'cross', 'smug']], [[0, 'cross', 'smug']], [[0, 'cross', 'smug']]]); break;
    case 'mech':   // ILUSTRASI beat: the scene is a clump of strangers staring up (crowd figures); no full characters
      break;
    case 'grow':   // thirty people, almost all real customers
      P.push({who: 'rudi', p: RUDI, ...seq(lf, [[0, 'proud', 'proud'], [at(0.4), 'cheer', 'grin']]), gaze: 'cam', talk: true});
      queue(['ibu', 'ojol', 'joki1', 'joki2', 'joki3'], [[[0, 'idle', 'happy']], [[0, 'bounce', 'happy']], [[0, 'idle', 'neutral']], [[0, 'cross', 'smug']], [[0, 'idle', 'happy']]]); break;
    case 'rival':  // Pak Beni, red-faced, ten hired queuers in front of his warung (crowd figures)
      P.push({who: 'beniRage', p: [6.6, 0, 7.4], ...seq(lf, [[0, 'cross', 'angry'], [at(0.4), 'flex', 'angry'], [at(0.75), 'point', 'angry']]), gaze: STALL, talk: true}); break;
    case 'smell':  // two of his queuers catch the smell of the rival's bakso
      P.push({who: 'beniRage', p: [6.6, 0, 7.4], ...seq(lf, [[0, 'cross', 'angry']]), gaze: STALL});
      P.push({who: 'joki2', p: [2.4, 0, 6.6], ...seq(lf, [[0, 'lookSide', 'surprised'], [at(0.5), 'idle', 'happy']]), gaze: CART});
      P.push({who: 'joki3', p: [4.2, 0, 6.6], ...seq(lf, [[0, 'idle', 'neutral'], [at(0.35), 'lookSide', 'surprised'], [at(0.7), 'bounce', 'happy']]), gaze: CART}); break;
    case 'twist': { // golden hour: they run to the other queue; Beni is left alone
      const run = Math.min(1, Math.max(0, (u - 0.1) / 0.55)), x2 = 2.4 + (-5.5 - 2.4) * run, x3 = 4.2 + (-7.0 - 4.2) * run;
      P.push({who: 'beni', p: [6.6, 0, 7.4], ...seq(lf, [[0, 'idle', 'surprised'], [at(0.45), 'slump', 'sad']]), gaze: [x2, 1.2, 6.8]});
      P.push({who: 'joki2', p: [x2, 0, 6.8], ...seq(lf, [[0, 'walk', 'happy']]), dir: -1});
      P.push({who: 'joki3', p: [x3, 0, 7.8], ...seq(lf, [[0, 'walk', 'grin']]), dir: -1});
      P.push({who: 'rudi', p: RUDI, ...seq(lf, [[0, 'idle', 'surprised'], [at(0.55), 'cheer', 'grin']]), gaze: 'cam'}); break; }
    case 'end':    // Rudi serves a bowl; the queue is real
      P.push({who: 'rudi', p: RUDI, ...seq(lf, [[0, 'present', 'proud'], [at(0.6), 'proud', 'proud']]), gaze: [-4.5, 1.3, 7.0]});
      queue(['ibu', 'ojol'], [[[0, 'idle', 'happy'], [at(0.5), 'cheer', 'happy']], [[0, 'idle', 'happy']]]); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [] as MeterP[], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
