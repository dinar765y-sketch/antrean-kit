// HD 2D graphics + caption keywords for "the sliced bread bet" (demo of engine/render/overlay.tsx).
import type {G} from '../../engine/render/overlay';
import {SHOT_REAL as R} from './timeline';
export const GRAPHICS: G[] = [
  {kind: 'stamp', t: R.july + 0.2, d: 2.4, text: 'JULY 1928', color: '#ffd23a', y: 0.3},
  {kind: 'counter', t: R.rush + 1.2, d: 4.2, from: 0, to: 2000, suffix: '%', label: 'SALES IN 2 WEEKS', y: 0.3},
];
export const HIGHLIGHT: string[] = ['sliced', 'bread', 'stale', 'bankrupt', 'startling', 'thousand', 'percent'];
