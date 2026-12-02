import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { RX,RY,RZ,basis,probs,c } from '../quantum.ts';
import { choice,op,cx,sequence,row,type Lab,type Op } from './gate-lab.ts';

type Recipe = {operation:Op;wire:number;kind:number;exponent:number};
function randomRecipe(seed:number,layers:number):Recipe[]{
 let x=seed>>>0;const next=()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x;};
 const recipe:Recipe[]=[];
 for(let d=0;d<layers;d++){
  for(let j=0;j<4;j++){
   const kind=(next()>>>16)%3,exponent=(next()>>>16)%8+1,t=exponent*Math.PI/8;
   recipe.push({wire:j,kind,exponent,operation:op(['RX','RY','RZ'][kind]+'('+Math.round(t*180/Math.PI*10)/10+'°)',[RX,RY,RZ][kind](t),j)});
  }
  for(let j=d%2;j<3;j+=2)recipe.push({wire:j,kind:3,exponent:0,operation:cx(j,j+1)});
 }
 return recipe;
}
export const randomOps=(seed:number,layers:number):Op[]=>randomRecipe(seed,layers).map(x=>x.operation);

// Half-angles are integer multiples of π/16. Track exact numerator support in
// Z[ζ]/(ζ^16+1), ζ=e^(iπ/16); x^16+1 is its minimal polynomial.
// Each rotation adds a common factor 1/2, irrelevant to the zero test.
type Cyclotomic=bigint[];
const zero=():Cyclotomic=>Array<bigint>(16).fill(0n);
function shift(a:Cyclotomic,k:number){
 const b=zero();
 for(let j=0;j<16;j++){const t=((j+k)%32+32)%32;b[t%16]+=t<16?a[j]:-a[j];}
 return b;
}
const add=(a:Cyclotomic,b:Cyclotomic,sign=1n)=>a.map((v,i)=>v+sign*b[i]);
const cosine=(a:Cyclotomic,m:number)=>add(shift(a,m),shift(a,-m));
const sine=(a:Cyclotomic,m:number)=>shift(add(shift(a,m),shift(a,-m),-1n),-8);
function advance(state:Cyclotomic[],g:Recipe):Cyclotomic[]{
 const mask=1<<(3-g.wire),m=g.exponent;
 if(g.kind===3)return state.map((_,i)=>state[(i&mask)?i^(mask>>1):i]);
 const out=state.map(zero);
 for(let i=0;i<16;i++)if(!(i&mask)){
  const a=state[i],b=state[i|mask];
  if(g.kind===0){
   const sinA=shift(sine(a,m),-8),sinB=shift(sine(b,m),-8);
   out[i]=add(cosine(a,m),sinB);out[i|mask]=add(cosine(b,m),sinA);
  }else if(g.kind===1){
   out[i]=add(cosine(a,m),sine(b,m),-1n);out[i|mask]=add(cosine(b,m),sine(a,m));
  }else{
   out[i]=shift(a,-m).map(x=>2n*x);out[i|mask]=shift(b,m).map(x=>2n*x);
  }
 }
 return out;
}
export function rcsSteps(seed:number,layers:number){
 const recipe=randomRecipe(seed,layers),steps=sequence(basis(4,0),recipe.map(g=>g.operation),'Sample from the resulting exact distribution.');
 let state=Array.from({length:16},zero);state[0][0]=1n;
 recipe.forEach((g,k)=>{
  state=advance(state,g);
  const s=steps[k+1].state!;
  state.forEach((a,i)=>{if(a.every(coef=>coef===0n))s[i]=c(0);});
 });
 steps.at(-1)!.rows=[row('Circuit gates',recipe.length),row('Output dimension',16)];
 return steps;
}
export const lab:Lab={controls:[choice('seed','Circuit seed',['1','2','3','4','5']),choice('layers','Layers',['1','2','3','4'])],run:v=>rcsSteps(+v.seed,+v.layers)};

const p = probs(lab.run({...defaults(lab),seed:"1",layers:"1"}).at(-1)!.state!);
const answer = p.every(x=>Math.abs(x-1/16)<1e-10) ? 0 : p.some(x=>x===0) && p.some(x=>x>1/16) ? 1 : 2;
export const guess = makeGuess({
  question: "Set seed 1 and one layer. Are all 16 output strings equally likely?",
  choices: ["Yes, every string has probability 1/16", "No, some have zero probability", "No, all are nonzero but unequal"],
  answer,
  why: "Seed 1 with one layer has two outputs with probability about 0.463 each, and several outputs with probability zero.",
});
