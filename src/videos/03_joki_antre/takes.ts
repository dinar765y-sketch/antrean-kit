// Camera for "Antrean Bayaran". Signature of THIS video: a lateral tracking move along the queue (tail <-> head) and one big pull-back reveal of the 30-person line;
// the rival side is entered by whip. Times are fractions of each shot, so a real voice only moves them.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {shotEndReal} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const S = (n: string, u: number) => R[n] + u * (shotEndReal(n) - R[n]);
export const PROPS: Props = {
  cart: [[-4.5, 1.3, 5.8], [1.3, 0.9, 0.6]],
  money: [[-3.6, 1.3, 5.7], [0.5, 0.3, 0.5]],
  bowl: [[-4.0, 1.25, 5.8], [0.3, 0.2, 0.3]],
  queueMid: [[-9, 1.0, 7.0], [6, 1.0, 0.6]],
  queueAll: [[-14, 1.0, 7.0], [11, 1.0, 0.6]],
  stare: [[-12.5, 1.0, 7.0], [2.0, 1.2, 0.8]],
  beniStall: [[4, 1.5, 5.2], [3.3, 1.5, 1.2]],
  queueRun: [[-3, 1.0, 7.2], [9, 1.0, 0.8]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'push in on Rudi paying, then slide along the line of paid queuers', keys: [
    K(R.hook, 'rudi', 'MS', 22, 4, 42, {push: 1.06}),
    K(S('hook', 0.5), ['joki1', 'joki2', 'joki3'], 'MS', -6, 4, 44, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'setup', why: 'nobody stops: track the passers-by crossing, end on Rudi drooping', keys: [
    K(R.setup, 'rudi', 'MCU', -12, 3, 40, {push: 1.05}),
    K(S('setup', 0.4), 'ibu', 'MS', 20, 4, 42, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.04}),
    K(S('setup', 0.75), 'rudi', 'MCU', -10, 3, 40, {move: 'pullpush', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'idea', why: 'the note, then both faces as it changes hands', keys: [
    K(R.idea, 'prop:money', 'CU', -28, 8, 38, {push: 1.08}),
    K(S('idea', 0.6), ['rudi', 'joki1'], 'MS', 10, 4, 42, {move: 'pullpush', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'effect', why: 'counter at the cart, then pull back to see 2 become 8', keys: [
    K(R.effect, 'prop:cart', 'MS', -14, 4, 44, {push: 1.04}),
    K(S('effect', 0.45), 'prop:queueMid', 'FS', 10, 5, 46, {move: 'pullpush', lead: 0.3, dur: 1.2, push: 1.04})]},
  {name: 'mech', why: 'ILUSTRASI beat: one stranger stares, then fifteen; slow reveal', keys: [
    K(R.mech, 'prop:stare', 'MS', -6, 5, 42, {push: 1.05}),
    K(S('mech', 0.5), 'prop:stare', 'FS', 8, 6, 46, {move: 'pullpush', lead: 0.5, dur: 1.4, push: 1.02})]},
  {name: 'grow', why: 'Rudi grinning, then the big pull-back that reveals the 30-person line', keys: [
    K(R.grow, 'rudi', 'MCU', 22, 3, 40, {push: 1.05}),
    K(S('grow', 0.3), 'prop:queueAll', 'FS', 10, 5, 48, {move: 'pullpush', lead: 0.4, dur: 1.6, push: 1.03})]},
  {name: 'rival', why: 'whip to the red-faced rival, close in as he points', keys: [
    K(R.rival, 'beniRage', 'MS', -8, 4, 44, {push: 1.05}),
    K(S('rival', 0.55), 'beniRage', 'MCU', -12, 3, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.07})]},
  {name: 'smell', why: 'two queuers sniff the air, slide from one to the other', keys: [
    K(R.smell, 'joki2', 'MCU', -18, 3, 40, {push: 1.06}),
    K(S('smell', 0.5), ['joki2', 'joki3'], 'MS', -8, 4, 42, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'twist', why: 'golden hour: the stall, the stampede along the street, Rudi astonished', keys: [
    K(R.twist, 'prop:beniStall', 'MS', 0, 5, 44, {push: 1.04}),
    K(S('twist', 0.35), 'prop:queueRun', 'FS', 14, 5, 46, {move: 'dolly', lead: 0.3, dur: 1.4, push: 1.03}),
    K(S('twist', 0.75), 'rudi', 'MCU', -10, 3, 40, {move: 'pullpush', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 'end', why: 'last push on one bowl of bakso', keys: [
    K(R.end, ['rudi', 'ibu'], 'MS', -6, 4, 42, {push: 1.04}),
    K(S('end', 0.45), 'prop:bowl', 'CU', -6, 10, 36, {move: 'pullpush', lead: 0.3, dur: 1.0, push: 1.1})]},
];
export const KICKS: Kick[] = [];
// hidden cuts: a whip-pan when the scene changes side or kind (street -> rival, rival -> ILUSTRASI) and on the twist
export const WHIPS: Whip[] = [[R.setup, 1], [R.mech, -1], [R.rival, 1], [R.twist, -1]].map(([t, s]) => ({t, s}));
export const FLASHES: Flash[] = [{t: R.twist + 0.05, a: 0.5}];
