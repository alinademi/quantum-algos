import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"pair",label:"Known pair",initial:"a",options:[{"value": "a", "label": "0011, 1010"}, {"value": "b", "label": "0101, 0110"}]},
    {key:"d",label:"Returned Hadamard bits d",initial:"1000",options:[{"value": "1000", "label": "1000"}, {"value": "0001", "label": "0001"}, {"value": "1011", "label": "1011"}, {"value": "1111", "label": "1111"}]}],
  run:v=>{
const [a,b]=v.pair==='a'?[3,10]:[5,6],x=a^b,d=parseInt(v.d,2),p=(x&d).toString(2).split('1').length-1;
return [row('XOR',x.toString(2).padStart(4,'0')),row('Expected parity',p%2)];
  },
};
const choices=["0", "1"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For the default pair and returned string d, what parity bit is checked?",choices,answer:choices.findIndex(choice => choice === starting[1].value),
  why:"The returned d selects the first bit of XOR 1001.",
});
