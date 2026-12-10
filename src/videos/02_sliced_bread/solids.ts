// Solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
// [x0, x1, y0, y1, z0, z1, name]. The workbench stands in the free front area of the shop (the aisle shelves start at z -2.25, x +-1.3);
// the sandwich board stands in front of the bakery door.
const BENCH: Box = [1.6, 3.4, 0, 0.95, -0.6, 0.2, 'bench'];
const BOARD: Box = [-5.85, -4.55, 0, 1.3, 5.2, 5.8, 'board'];
export const SOLIDS: Box[] = [...townSolids(), BENCH, BOARD];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), BENCH, BOARD];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
