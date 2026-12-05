import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Bits",initial:"4",options:[{"value": "2", "label": "2"}, {"value": "3", "label": "3"}, {"value": "4", "label": "4"}, {"value": "5", "label": "5"}, {"value": "6", "label": "6"}]}],
  run:v=>{
const n=+v.n,N=1<<n,pc=(x:number)=>x.toString(2).split('1').length-1;
const a=Array.from({length:N},(_,x)=>pc(x)%2);
for(let i=0;i<n;i++)for(let s=0;s<N;s++)if(s&(1<<i))a[s]-=a[s^(1<<i)];
const degree=Math.max(...a.map((x,s)=>x===0?0:pc(s)));
return [row('Degree',degree),row('Full coefficient',a[N-1]),row('Exact-degree bound',Math.ceil(degree/2)),row('Nonzero terms',a.filter(Boolean).length)];
  },
};
const choices=["1", "2", "4"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Four-bit parity requires at least how many queries?",choices,answer:choices.findIndex(choice => choice === starting[2].value),
  why:"Set n = 4; parity has approximate degree four even with bounded error, and each query adds at most two to acceptance degree.",
});
