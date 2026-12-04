import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Address bits",initial:"2",options:[{"value": "2", "label": "2"}, {"value": "4", "label": "4"}, {"value": "6", "label": "6"}]},
    {key:"g",label:"Second table",initial:"aligned",options:[{"value": "aligned", "label": "aligned"}, {"value": "orthogonal", "label": "orthogonal"}]}],
  run:v=>{
const n=+v.n,N=2**n,sign=(x:number)=>{let p=0;for(let i=0;i<n;i+=2)p^=((x>>i)&1)&((x>>(i+1))&1);return 1-2*p;};const f=Array.from({length:N},(_,x)=>sign(x)),g=f.map((x,i)=>v.g==='orthogonal'&&i>=N/2?-x:x);
let sum=0;for(let x=0;x<N;x++)for(let y=0;y<N;y++)sum+=f[x]*g[y]*((-1)**((x&y).toString(2).split('1').length-1));
const phi=sum/N**1.5;return [row('Forrelation',phi.toFixed(9)),row('Zero probability',(phi*phi).toFixed(9)),row('Promise side',phi>=0.6?'High':'Near zero')];
  },
};
const choices=["0", "0.5", "1"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"What is the aligned two-query zero probability?",choices,answer:choices.findIndex(choice => choice === String(+starting[1].value)),
  why:"The Fourier signs match: Φ²=1.",
});
