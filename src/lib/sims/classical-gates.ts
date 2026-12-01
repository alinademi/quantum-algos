import { makeGuess } from '../guess.ts';
import { choice, details, row, type Lab } from './gate-lab.ts';
export const boolean = (name: string, a: number, b: number): number => {
  if ((a !== 0 && a !== 1) || (name !== 'NOT' && b !== 0 && b !== 1)) throw new RangeError('Boolean gate inputs must be bits');
  if (name === 'NOT') return a ^ 1;
  if (name === 'AND') return a & b;
  if (name === 'OR') return a | b;
  if (name === 'XOR') return a ^ b;
  if (name === 'NAND') return 1 ^ (a & b);
  throw Error('unknown Boolean gate');
};
export function nandTrace(name: string, a: number, b: number) {
  const trace: { a: number; b: number; out: number }[] = [];
  const n = (x: number, y: number) => { const out=boolean('NAND',x,y);trace.push({a:x,b:y,out});return out; };
  const evaluate=()=>{
  if (name === 'NOT') return n(a, a);
  if (name === 'AND') { const t=n(a,b);return n(t,t); }
  if (name === 'OR') return n(n(a,a), n(b,b));
  if (name === 'XOR') { const t = n(a,b); return n(n(a,t), n(b,t)); }
  if (name === 'NAND') return n(a,b);
  throw Error('unknown Boolean gate');
  };
  return {out:evaluate(),trace};
}
export const viaNand=(name:string,a:number,b:number)=>nandTrace(name,a,b).out;
export const lab: Lab = {
  controls: [choice('gate','Logic gate',['NOT','AND','OR','XOR','NAND']), choice('a','Input A',['0','1']), choice('b','Input B',['0','1'],v=>v.gate!=='NOT')],
  run: ({gate,a,b}) => [
    details('Truth table','The output for each possible input; the selected inputs are shown in the next step.', (gate==='NOT'?['0','1']:['00','01','10','11']).map(s=>row(s,boolean(gate,+s[0],+(s[1]??'0'))))),
    details('Selected inputs','Each gate gives one deterministic classical bit.',[row('A',a),...(gate==='NOT'?[]:[row('B',b)]),row(gate,boolean(gate,+a,+b))]),
    details('NAND only','The same result, calculated using only NAND gates in order.',[...nandTrace(gate,+a,+b).trace.map((t,i)=>row('Gate '+(i+1),'NAND('+t.a+', '+t.b+') = '+t.out)),row('Output',viaNand(gate,+a,+b))])
  ],
};

export const guess = makeGuess({
  question: 'What does NAND output if both input bits are 1?',
  choices: ['0', '1', 'It depends on the last output'],
  answer: ['0', '1'].indexOf(String(boolean('NAND', 1, 1))),
  why: 'Set the gate to NAND and both inputs to 1. AND gives 1 and NAND flips that result.',
});
