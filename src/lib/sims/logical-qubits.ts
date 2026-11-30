import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export function logicalResources(physical: number, perLogical: number, locations: number, rate: number) {
  if (![physical, perLogical, locations].every(Number.isSafeInteger) || physical < 0 || perLogical < 1 || locations < 0 ||
      !Number.isFinite(rate) || rate < 0 || rate > 1)
    throw new InputError('Use nonnegative whole counts, a positive block cost and an error chance from 0 to 1.');
  const count = Math.floor(physical / perLogical);
  // Under independent errors, evaluate 1-(1-rate)^locations without cancellation.
  const risk = count === 0 ? null : locations === 0 ? 0 : -Math.expm1(locations * Math.log1p(-rate));
  return { count, unused: physical - count * perLogical, risk };
}
const options = (xs: string[]) => xs.map(value => ({value,label:value}));
export const mathLab: MathLab = {
  controls: [
    {key:'physical',label:'Hypothetical physical-qubit budget',initial:'1000',options:options(['100','1000','10000'])},
    {key:'cost',label:'Assumed physical qubits per logical block',initial:'50',options:options(['5','10','50','100','200'])},
    {key:'locations',label:'Independent logical error opportunities',initial:'1000',options:options(['10','1000','1000000'])},
    {key:'rate',label:'Assumed logical error chance per opportunity',initial:'0.0001',options:options(['0.001','0.0001','0.000001'])},
  ],
  run: v => {
    const s=logicalResources(Number(v.physical),Number(v.cost),Number(v.locations),Number(v.rate));
    return [
      {label:'Model setup',value:'Disjoint equal-cost blocks; independent logical faults'},
      {label:'Logical blocks that fit',value:String(s.count)},
      {label:'Physical qubits left over',value:String(s.unused)},
      {label:'Chance of at least one logical fault',value:s.risk===null?'No block fits':'≈ '+(100*s.risk).toFixed(6)+'%'},
      {label:'Precision',value:'Exact block counts; probability rounded to six decimal places.'},
    ];
  },
};
const choices = ['20','50','1000'] as const;
const answer=runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Logical blocks that fit')?.value;
export const guess=makeGuess({
  question:'If 1000 physical qubits are available and each protected block costs 50, how many such logical qubits fit?',
  choices,answer:choices.findIndex(x=>x===answer),
  why:'At the starting budget and block cost, divide 1000 by 50. The independent error chance is a separate assumption.',
});
