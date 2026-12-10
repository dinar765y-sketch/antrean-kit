// Light story: pale morning -> midday -> golden hour for the twist and the ending. Open street: no practical-lit interior.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [SHOT_REAL.twist, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3, 0] as [number, number, number], lampPt: [0, 2.9, 0] as [number, number, number], cool: [0, 2.2, -3] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
