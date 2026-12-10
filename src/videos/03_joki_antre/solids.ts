// Solids for the checkers. Street scene: shop-house fronts at z = 4.0 (bodies go back to z -8), sidewalk z 4.1..8.3, curb at 8.38.
type Box = [number, number, number, number, number, number, string];
const RUKO: Box[] = [-20, -12, -4, 4, 12, 20].map((x) => [x - 4, x + 4, 0, 9, -8, 3.95, 'ruko'] as Box);
const GEROBAK: Box = [-5.65, -3.35, 0, 1.1, 5.25, 6.35, 'gerobak'];         // cart at (-4.5, 5.8)
const MEJA_BENI: Box = [2.4, 5.6, 0, 1.0, 4.25, 5.15, 'meja beni'];         // rival warung table
const POLES: Box[] = [[-9.65, -9.35, 0, 8.4, 8.4, 8.7, 'tiang'], [13.85, 14.15, 0, 8.4, 8.4, 8.7, 'tiang']];
export const SOLIDS: Box[] = [...RUKO, GEROBAK, MEJA_BENI, ...POLES];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'setup1', kind: 'FGBLOCK', why: 'ojol pejalan kaki melintas di depan ibu 2 frame terukur - memang adegan orang lewat tanpa berhenti'},
  {key: 'twist2', kind: 'FGBLOCK', why: 'joki2 berlari melintas di depan Rudi 1 frame terukur saat stampede twist'},
];
