// Set for "Antrean Bayaran": an Indonesian shop-house street (kit "jalan"). Everything that changes (queue length, money, rival's queuers, bulbs) is a pure function of the frame.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useJalan, Street, Ruko, Gerobak, Warung, QueueLine, PowerPole, Motor, Tree, Bulb, Money, Crowd} from '../../engine/kits/jalan/jalan';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};   // e.g. {voice: '03_joki_antre/voice.wav', bed: '03_joki_antre/bed.mp3'} (files in public/)
export const useSetData = () => ({jalan: useJalan()});
type P = {d: ReturnType<typeof useSetData>; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const COLS = ['#2f9a4a', '#e8742a', '#9a4a8a', '#f2c230', '#2f6f9a', '#c8432a', '#3a7a5a', '#d9b45a'];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = (x: number) => 1 - Math.pow(1 - cl(x), 2);
type Item = {p: [number, number, number]; col: string; ph?: number; s?: number};
const row = (n: number, x0: number, dx: number, z: number, col: (i: number) => string): Item[] => Array.from({length: Math.max(0, n)}, (_, i) => ({p: [x0 + dx * i, 0, z], col: col(i), ph: i}));
export const SetBefore: React.FC<P> = ({d, f, st}) => {
  const s = shotAt(f), m = d.jalan, n = s.name, u = s.t, crowd: Item[] = [];
  const golden = n === 'twist' || n === 'end';
  // Rudi's paid queuers beyond the three full characters (hook / idea / effect)
  if (['hook', 'idea', 'effect'].includes(n)) crowd.push({p: [-7.5, 0, 7.0], col: '#2f9a4a'}, {p: [-8.5, 0, 7.0], col: '#e8742a'});
  // effect: day 1 = 2 customers, day 2 = 8
  if (n === 'effect') crowd.push(...row(u < 0.45 ? 2 : 2 + Math.floor(cl((u - 0.45) / 0.55) * 6.99), -9.5, -0.8, 7.0, (i) => COLS[i % 8]));
  // mech: one stranger stares, then fifteen
  if (n === 'mech') {
    if (u < 0.42) crowd.push({p: [-12.5, 0, 7.0], col: '#9a4a8a'});
    else for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) crowd.push({p: [-14.0 + 0.7 * c, 0, 6.4 + 0.55 * r], col: COLS[(r * 5 + c) % 8], ph: r * 5 + c});
  }
  // grow: the line fills up to 30 (5 full characters + 24 crowd figures + Rudi)
  if (n === 'grow') crowd.push(...row(Math.floor(24 * ease(u * 1.15)), -9.4, -0.8, 7.0, (i) => COLS[i % 8]));
  if (['rival', 'smell', 'twist', 'end'].includes(n) && n !== 'rival' && n !== 'smell') crowd.push(...row(24, -9.4, -0.8, 7.0, (i) => COLS[i % 8]));
  // the rival's ten hired queuers: appear in 'rival', stay in 'smell', run to Rudi's line in 'twist' (turning warm-coloured as they arrive), stand in his line in 'end'
  const BX = (i: number) => 0.4 + 0.8 * i, BCOL = (i: number) => (i % 2 ? '#6a7a8a' : '#4a5a70');
  if (n === 'rival') crowd.push(...row(Math.floor(10 * cl(u * 1.7)), 0.4, 0.8, 6.0, BCOL));
  if (n === 'smell') crowd.push(...row(10, 0.4, 0.8, 6.0, BCOL));
  if (n === 'twist') for (let i = 0; i < 10; i++) {
    const r = cl((u - 0.1 - 0.03 * i) / 0.5), x = BX(i) + (-5.0 - 0.75 * i - BX(i)) * ease(r), z = 6.0 + 1.6 * ease(r);
    crowd.push({p: [x, 0, z], col: r > 0.95 ? (i % 2 ? '#f2b234' : '#e0592a') : BCOL(i), ph: i});
  }
  if (n === 'end') crowd.push(...row(10, -5.0, -0.75, 7.6, (i) => (i % 2 ? '#f2b234' : '#e0592a')));
  // money: held up in the hook, travels to joki1's hand in the idea
  const moneyP: [number, number, number] | null = n === 'hook' ? [-4.05, 1.32, 4.95] : n === 'idea' ? [(-4.05 + -0.45 * ease((u - 0.15) / 0.55)), 1.34, 4.95 + 1.5 * ease((u - 0.15) / 0.55)] : null;
  return (<>
    <Street m={m} w={90} />
    <Ruko m={m} p={[-20, 0, 4.0]} col="rukoB" sign="APOTEK" signBg="#f4ead6" />
    <Ruko m={m} p={[-12, 0, 4.0]} col="rukoA" sign="TOKO KELONTONG" />
    <Ruko m={m} p={[-4, 0, 4.0]} col="rukoB" sign="DIKONTRAKAN" signBg="#f2b234" />
    <Ruko m={m} p={[4, 0, 4.0]} col="rukoC" sign="SOTO AYAM" signBg="#4a5a70" signFg="#e8eaf0" open />
    <Ruko m={m} p={[12, 0, 4.0]} col="rukoD" sign="FOTO COPY" />
    <Ruko m={m} p={[20, 0, 4.0]} col="rukoA" sign="SALON" signBg="#f4ead6" />
    <Gerobak m={m} p={[-4.5, 0, 5.8]} f={f} steamK={n === 'grow' ? 1.6 : n === 'smell' ? 2.2 : 1} />
    <Warung m={m} p={[4, 0, 4.0]} text="PAK BENI" f={f} />
    <QueueLine m={m} a={[-5.2, 0, 7.9]} b={[-17, 0, 7.9]} n={8} />
    <PowerPole m={m} p={[-9.5, 0, 8.55]} to={[14, 0, 8.55]} />
    <PowerPole m={m} p={[14, 0, 8.55]} />
    <Motor m={m} p={[-8, 0, 9.7]} col="red" /><Motor m={m} p={[-6.4, 0, 9.7]} col="blue" /><Motor m={m} p={[9, 0, 9.7]} col="green" /><Motor m={m} p={[10.5, 0, 9.7]} col="yellow" />
    <Motor m={m} p={[-13.6, 0, 5.3]} ry={1.57} col="blue" /><Motor m={m} p={[-12.2, 0, 5.6]} ry={1.57} col="red" />
    <Tree m={m} p={[-17.5, 0, 8.0]} /><Tree m={m} p={[17.5, 0, 8.0]} h={4.4} />
    {golden && <><Bulb m={m} p={[-5.3, 2.3, 5.8]} /><Bulb m={m} p={[-3.7, 2.3, 5.8]} /></>}
    {moneyP && <Money m={m} p={moneyP} s={2.2} />}
    {crowd.length > 0 && <Crowd m={m} items={crowd} f={f} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
