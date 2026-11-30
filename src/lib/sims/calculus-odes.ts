import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { parseInteger } from './vectors.ts';
import { c, mul, norm2 } from '../quantum.ts';
import type { State } from '../quantum.ts';

export const DISPLAY_TOLERANCE=1e-8;
export function scalarSolution(t:bigint){return {value:t*t+1n,rate:2n*t};}
/** y'=ky for a fixed real or complex k. */
export function exponentialSolution(y0: ReturnType<typeof c>, k: ReturnType<typeof c>, t: number) {
  const factor = Math.exp(k.re*t);
  const value = mul(y0, c(factor*Math.cos(k.im*t), factor*Math.sin(k.im*t)));
  return {value, rate: mul(k,value)};
}
/** For H=X, ħ=1 and initial ket |0>, exact formula evaluated in floating point. */
export function qubitSolution(t:number):{state:State;rate:State;normSquared:number}{
  if(!Number.isFinite(t)||Math.abs(t)>100)throw new InputError('Enter a finite time between -100 and 100.');
  const phase=exponentialSolution(c(1),c(0,-1),t).value;
  const a=phase.re,s=-phase.im;
  const state=[c(a),c(0,-s)];
  return {state,rate:[c(-s),c(0,-a)],normSquared:norm2(state)};
}
export function parseTime(text:string):number{
  const t=text.trim(),value=Number(t);
  if(t.length>30||!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(t)||!Number.isFinite(value)||Math.abs(value)>100)
    throw new InputError('Qubit time: enter a decimal time between -100 and 100.');
  return value;
}
function rounded(n:number):string{return (Math.abs(n)<5e-9?0:n).toFixed(8);}
const vectorText=(state:State):string=>'['+state.map(z=>rounded(z.re)+(z.im<0&&rounded(Math.abs(z.im))!=='0.00000000'?' - ':' + ')+rounded(Math.abs(z.im))+'i').join(', ')+']ᵀ';

export const mathLab:MathLab={
  controls:[
    {key:'t',label:'Scalar time t',initial:'2',hint:'Whole-number time with at most nine digits.'},
    {key:'qt',label:'Qubit time (ħ = 1, H = X)',initial:'1.5707963267948966',hint:'Decimal time between -100 and 100; Ht has angle in radians.'},
  ],
  run:({t,qt})=>{
    const classical=scalarSolution(parseInteger(t,'Scalar time')),quantum=qubitSolution(parseTime(qt));
    return [
      {label:"Scalar y(t) for y'=2t, y(0)=1",value:String(classical.value)},
      {label:"Scalar derivative y'(t)",value:String(classical.rate)},
      {label:'Qubit state from |0⟩',value:'≈ '+vectorText(quantum.state)},
      {label:'Qubit rate of change',value:'≈ '+vectorText(quantum.rate)},
      {label:'Qubit squared norm',value:'≈ '+rounded(quantum.normSquared)},
      {label:'Precision',value:'Scalar values exact; qubit numbers rounded to 8 decimal places, checked to absolute tolerance 10⁻⁸.'},
    ];
  }
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Scalar y(t) for y'=2t, y(0)=1")?.value;
const guessChoices = ["4", "9", "5"] as const;
export const guess = makeGuess({
  question: "With y′ = 2t and y(0) = 1, what is y(2)?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At the starting t = 2, integrating gives y(t) = 1 + t², hence 5.",
});
