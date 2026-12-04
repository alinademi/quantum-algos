import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"state",label:"Input state",initial:"x",options:[{"value": "x", "label": "|+⟩"}, {"value": "y", "label": "|+i⟩"}, {"value": "z", "label": "|0⟩"}]},
    {key:"key",label:"Key ab",initial:"01",options:[{"value": "00", "label": "00"}, {"value": "01", "label": "01"}, {"value": "10", "label": "10"}, {"value": "11", "label": "11"}]}],
  run:v=>{
const r=['x','y','z'].map(x=>+(x===v.state)),apply=(r:number[],k:string)=>r.map((x,i)=>x*(-1)**([+k[1],+k[0]+ +k[1],+k[0]][i])),e=apply(r,v.key),d=apply(e,v.key),avg=[0,0,0];for(const k of ['00','01','10','11'])apply(r,k).forEach((x,i)=>avg[i]+=x/4);
return [row('Input Bloch vector',r.join(', ')),row('Encrypted Bloch vector',e.join(', ')),row('Without key',avg.join(', ')),row('Decrypted Bloch vector',d.join(', '))];
  },
};
const choices=["0, 0, 0", "1, 0, 0", "-1, 0, 0"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"What Bloch vector does the default encrypted qubit have without the key?",choices,answer:choices.findIndex(choice => choice === starting[2].value),
  why:"Averaging all four equally likely keys cancels every axis.",
});
