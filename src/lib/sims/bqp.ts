import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

const probabilities=[
  {value:'0',a:0n,b:1n},{value:'1/3',a:1n,b:3n},{value:'1/2',a:1n,b:2n},
  {value:'3/5',a:3n,b:5n},{value:'2/3',a:2n,b:3n},{value:'3/4',a:3n,b:4n},{value:'1',a:1n,b:1n},
];
const lengths=[1,3,5,7,9,15];
function fraction(a:bigint,b:bigint):string {
  let x=a,y=b;
  while(y!==0n) [x,y]=[y,x%y];
  return b/x===1n?String(a/x):a/x+'/'+b/x;
}

export const mathLab:MathLab={
  controls:[
    {key:'p',label:'Chance one run is correct',initial:'2/3',options:probabilities.map(p=>({value:p.value,label:p.value}))},
    {key:'r',label:'Number of fresh runs',initial:'3',options:lengths.map(k=>({value:String(k),label:String(k)}))},
  ],
  run:({p,r})=>{
    const prob=probabilities.find(q=>q.value===p);
    if(!prob)throw new InputError('Choose a listed single-run probability.');
    const count=lengths.find(k=>String(k)===r);
    if(!count)throw new InputError('Choose a listed odd number of independent runs.');
    const {a,b}=prob;
    // Track integer path weights after each run: a for correct, b-a for incorrect.
    // All path weights share denominator b^count after count runs.
    let weights=[1n];
    for(let j=0;j<count;j++) {
      const next=Array<bigint>(weights.length+1).fill(0n);
      for(let k=0;k<weights.length;k++) {
        next[k]+=weights[k]*(b-a);
        next[k+1]+=weights[k]*a;
      }
      weights=next;
    }
    const successes=weights.slice((count+1)/2).reduce((s,w)=>s+w,0n),total=b**BigInt(count);
    return [
      {label:'Single-run chance of being correct',value:fraction(a,b)},
      {label:'Runs (gate-count multiplier)',value:String(count)},
      {label:'Chance majority is correct',value:fraction(successes,total)},
      {label:'Chance majority is wrong',value:fraction(total-successes,total)},
      {label:'Meets the 2/3 success bar here?',value:3n*successes>=2n*total?'Yes':'No'},
      {label:'Model',value:'Exact ideal chances for independent, identical runs of one input. Not a device or a proof for all input lengths.'},
    ];
  },
};
const result=runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Chance majority is correct')?.value;
const choices=['2/3','8/27','20/27','1'] as const;
export const guess=makeGuess({
  question:'Each fresh run is correct with chance 2/3. For three independent runs, what is the chance the majority is right?',
  choices,
  answer:choices.findIndex(choice=>choice===result),
  why:'At 2/3 with three runs, either two or three answers must be correct. All three correct gives 8/27; exactly two gives 12/27.',
});
