import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { RX,RY,RZ,basis,probs } from '../quantum.ts';
import { choice,op,cx,sequence,row,type Lab,type Op } from './gate-lab.ts';
export function randomOps(seed:number,layers:number){let x=seed>>>0;const next=()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x;};const ops:Op[]=[];for(let d=0;d<layers;d++){for(let j=0;j<4;j++){const a=next(),k=(a>>>16)%3,t=((next()>>>16)%8+1)*Math.PI/8;ops.push(op(['RX','RY','RZ'][k]+'('+Math.round(t*180/Math.PI*10)/10+'°)',[RX,RY,RZ][k](t),j));}for(let j=d%2;j<3;j+=2)ops.push(cx(j,j+1));}return ops;}
export const lab:Lab={controls:[choice('seed','Circuit seed',['1','2','3','4','5']),choice('layers','Layers',['1','2','3','4'])],run:v=>{
 const ops=randomOps(+v.seed,+v.layers),s=sequence(basis(4,0),ops,'Sample from the resulting exact distribution.');s.at(-1)!.rows=[row('Circuit gates',ops.length),row('Output dimension',16)];return s;
}};

const p = probs(lab.run({...defaults(lab),seed:"1",layers:"1"}).at(-1)!.state!);
const answer = p.every(x=>Math.abs(x-1/16)<1e-10) ? 0 : p.some(x=>x<1e-10) && p.some(x=>x>1/16) ? 1 : 2;
export const guess = makeGuess({
  question: "Set seed 1 and one layer. Are all 16 output strings equally likely?",
  choices: ["Yes, every string has probability 1/16", "No, some have zero probability", "No, all are nonzero but unequal"],
  answer,
  why: "Seed 1 with one layer has two outputs with probability about 0.463 each, and several outputs with probability zero.",
});
