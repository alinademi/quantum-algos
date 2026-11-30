import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"e",label:"Flip probability e",initial:"0.25",options:[{"value": "0", "label": "0"}, {"value": "0.125", "label": "0.125"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const e=+v.e,p=.75,q=.25,a=(1-e)*p+e*(1-p),b=(1-e)*q+e*(1-q);
    const d=(x:number,y:number)=>x*Math.log2(x/y)+(1-x)*Math.log2((1-x)/(1-y));
    return [row('Input distributions','(3/4,1/4) and (1/4,3/4)'),row('Output P(0)',fmt(a)),row('Output Q(0)',fmt(b)),row('Before relative entropy',fmt(d(p,q))),row('After relative entropy',fmt(d(a,b))),row('Before trace distance',fmt(Math.abs(p-q))),row('After trace distance',fmt(Math.abs(a-b))),row('Optimal success after',fmt((1+Math.abs(a-b))/2)),row('Precision','Entropy in bits; rounded to nine decimal places.')];
  },
};
const choices=["No", "Yes"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"With a fair random flip e=1/2, can the two outputs be told apart?",choices,answer:(()=>{const r=runMathLab(mathLab,{e:'0.5'});return +r.find(x=>x.label==='After trace distance')!.value===0?0:1})(),
  why:"At e=1/2 both distributions are uniform, so their trace distance and relative entropy vanish.",
});
