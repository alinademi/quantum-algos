import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"phi",label:"Intended angle (degrees)",initial:"90",options:[{"value": "0", "label": "0"}, {"value": "45", "label": "45"}, {"value": "90", "label": "90"}, {"value": "135", "label": "135"}]},
    {key:"theta",label:"Rotation (degrees)",initial:"45",options:[{"value": "0", "label": "0"}, {"value": "45", "label": "45"}, {"value": "90", "label": "90"}, {"value": "135", "label": "135"}, {"value": "180", "label": "180"}, {"value": "225", "label": "225"}, {"value": "270", "label": "270"}, {"value": "315", "label": "315"}]},
    {key:"r",label:"Secret bit",initial:"1",options:[{"value": "0", "label": "0"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const phi=+v.phi,theta=+v.theta,r=+v.r,delta=(phi+theta+180*r)%360,possible=[(delta-phi+360)%360,(delta-phi+180+360)%360],rad=(x:number)=>x*Math.PI/180,rx=possible.reduce((s,x)=>s+Math.cos(rad(x))/2,0),ry=possible.reduce((s,x)=>s+Math.sin(rad(x))/2,0),clean=(x:number)=>Math.abs(x)<1e-12?0:x;
return [row('Sent angle (degrees)',delta),row('Compatible rotations',possible.join(', ')),row('Conditional Bloch vector',[clean(rx),clean(ry),0].join(', ')),row('Probability of sent angle','0.125')];
  },
};
const choices=["90", "135", "315"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"What angle is sent at the default setting?",choices,answer:choices.findIndex(choice => choice === starting[0].value),
  why:"90° + 45° + 180° = 315°.",
});
