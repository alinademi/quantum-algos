import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

const MAX_ITEMS=12;
function parseWeights(input:string):number[] {
  const s=input.trim();
  if(s.length>120 || !/^\d{1,3}(?:\s*,\s*\d{1,3})*$/.test(s))
    throw new InputError('Enter 1 to 12 comma-separated weights from 1 to 100 (1 to 3 digits each; at most 120 characters after trimming).');
  const weights=s.split(',').map(Number);
  if(weights.length>MAX_ITEMS || weights.some(w=>w<1 || w>100))
    throw new InputError('Enter 1 to 12 comma-separated weights from 1 to 100 (1 to 3 digits each; at most 120 characters after trimming).');
  return weights;
}
function parseTarget(input:string):number {
  const s=input.trim();
  if(!/^\d{1,4}$/.test(s) || Number(s)>1200)
    throw new InputError('Target must be a whole number from 0 to 1200 (1 to 4 digits).');
  return Number(s);
}
function parseWitness(input:string,n:number):string {
  const witness=input.trim();
  if(witness.length!==n || !/^[01]+$/.test(witness))
    throw new InputError('Enter one bit per weight: 1 means include, 0 means leave out.');
  return witness;
}
function selectedSum(weights:readonly number[],mask:string):number {
  let total=0;
  for(let i=0;i<weights.length;i++) if(mask[i]==='1')total+=weights[i];
  return total;
}

export const mathLab:MathLab={
  controls:[
    {key:'weights',label:'Item weights',initial:'2,3,5',hint:'1 to 12 whole numbers from 1 to 100, separated by commas (1 to 3 digits each; at most 120 characters after trimming).'},
    {key:'target',label:'Target sum',initial:'8',hint:'Whole number from 0 to 1200 (1 to 4 digits).'},
    {key:'witness',label:'Given selection (bits)',initial:'101',hint:'One bit per item, left to right. 1 means include, 0 means leave out.'},
  ],
  run:({weights:input,target:t,witness:w})=>{
    const weights=parseWeights(input),target=parseTarget(t),n=weights.length,witness=parseWitness(w,n);
    const given=selectedSum(weights,witness),candidates=2**n;
    let found=0, first='None';
    // Enumerate every mask, retaining just the current mask, count and first match.
    for(let i=0;i<candidates;i++) {
      const mask=i.toString(2).padStart(n,'0');
      if(selectedSum(weights,mask)===target) {
        if(found===0)first=mask;
        found++;
      }
    }
    return [
      {label:'Starting items, target and selection',value:weights.join(', ')+'; '+target+'; '+witness},
      {label:'Given selection sum',value:String(given)},
      {label:'Given selection valid?',value:given===target?'Yes':'No'},
      {label:'Item checks for given selection',value:String(n)},
      {label:'Any solution?',value:found>0?'Yes':'No'},
      {label:'One valid selection',value:first},
      {label:'Number of valid selections',value:String(found)},
      {label:'Number of selections checked',value:String(candidates)},
      {label:'Item checks for full search',value:String(n*candidates)},
      {label:'Bits in current selection',value:String(n)},
      {label:'Model',value:'Exact small-list counts; item checks are not elapsed time. Other storage is needed too.'},
    ];
  },
};
const rows=runMathLab(mathLab,defaults(mathLab));
const correct=rows.find(r=>r.label==='Given selection valid?')?.value==='Yes';
const exists=rows.find(r=>r.label==='Any solution?')?.value==='Yes';
const choices=['No valid selection exists','This selection fails, but another works','The given selection is valid'] as const;
export const guess=makeGuess({
  question:'With weights 2, 3, 5, target 8 and the starting selection 101, which statement is true?',
  choices,
  answer:choices.indexOf(correct?choices[2]:exists?choices[1]:choices[0]),
  why:'At the starting weights and target, selection 101 adds 2 and 5 to give 7. Selection 011 adds 3 and 5 to give 8, so the first failure proves nothing about the other masks.',
});
