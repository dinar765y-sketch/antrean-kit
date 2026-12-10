// Light story: [start seconds, 'day' | 'golden' | 'workshop'] and the practical-lit interior (the bakery = the grocery shell, front area).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [SHOT_REAL.lost, 'golden']];
export const INTERIOR = {shots: ['hook', 'idea', 'fire', 'laugh', 'yes', 'phones', 'years', 'end'], centre: [1.2, 0.3] as [number, number], pool: [1.2, 0, 0.4] as [number, number, number],
  lamp: [1.2, 2.95, 1.2] as [number, number, number], lampPt: [1.2, 2.85, 1.2] as [number, number, number], cool: [1.2, 2.2, -1.5] as [number, number, number], warm: [1.2, 2.7, 0.5] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
