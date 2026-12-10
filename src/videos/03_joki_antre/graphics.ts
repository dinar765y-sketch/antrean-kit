// HD 2D graphics for "Antrean Bayaran". Own graphic skin (chalkboard green panels, orange accent) so it does not look like the other videos.
import type {G, Skin} from '../../engine/render/overlay';
import {SHOT_REAL as R} from './timeline';
export const SKIN: Partial<Skin> = {ink: '#241726', cream: '#fff3d0', yel: '#ff8a2a', panel: '#1f3a2e'};
export const HL_COLOR = '#ffb02e';
export const GRAPHICS: G[] = [
  {kind: 'fiksi', t: 0.3, d: 59, text: 'CERITA FIKTIF'},
  {kind: 'stamp', t: R.idea + 1.2, d: 2.8, text: 'Rp 20.000', color: '#ffb02e', y: 0.34},
  {kind: 'counter', t: R.effect + 0.2, d: 4.0, from: 2, to: 8, label: 'PEMBELI BARU', anim: 3.0, y: 0.3},
  {kind: 'tag', t: R.mech + 0.2, d: 8.6, text: 'ILUSTRASI'},
  {kind: 'bars', t: R.mech + 1.2, d: 7.6, title: 'PEJALAN KAKI YANG BERHENTI', rows: [{name: '1 orang', value: 4, max: 50}, {name: '15 orang', value: 40, max: 50}], anim: 2.2, y: 0.2},
  {kind: 'label', t: R.mech + 1.2, d: 7.6, text: 'RISET NYATA, 1969', size: 34, y: 0.37},
  {kind: 'counter', t: R.grow + 0.4, d: 4.4, from: 0, to: 30, label: 'ORANG ANTRE', anim: 3.2, y: 0.3},
  {kind: 'stamp', t: R.rival + 2.6, d: 2.6, text: '10 JOKI', color: '#ff5a3c', y: 0.34},
  {kind: 'stamp', t: R.twist + 0.5, d: 2.4, text: 'PINDAH!', color: '#ffffff', y: 0.34},
];
/** caption words shown in the highlight colour (lowercase, punctuation ignored) */
export const HIGHLIGHT: string[] = ['antre', 'antrean', 'membayar', 'sepi', 'joki', 'sendiri', 'empat', 'persen', 'baksonya', 'bakso'];
