import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, numericInput, type MathLab } from './math-lab.ts';
import { fraction } from './matrices.ts';
import type { Fraction } from './matrices.ts';
import { fractionText } from './derivatives.ts';

export type Objective='quadratic'|'unequal-wells';
export function parseRational(text:string,label:string):Fraction{
  const parts=numericInput(text).match(/^([+-]?\d{1,4})(?:\/(\d{1,4}))?$/);
  if(!parts)throw new InputError(label+': enter a whole number or fraction like 1/4.');
  const n=BigInt(parts[1]),d=BigInt(parts[2]??'1');
  if(n<-1000n||n>1000n||d<1n||d>1000n)throw new InputError(label+': use a numerator from -1000 to 1000 and a positive denominator up to 1000.');
  return fraction(n,d);
}
const add=(a:Fraction,b:Fraction):Fraction=>fraction(a.numerator*b.denominator+b.numerator*a.denominator,a.denominator*b.denominator);
const scale=(a:Fraction,b:Fraction):Fraction=>fraction(a.numerator*b.numerator,a.denominator*b.denominator);
const subtract=(a:Fraction,b:Fraction):Fraction=>add(a,fraction(-b.numerator,b.denominator));
const compare=(a:Fraction,b:Fraction):bigint=>a.numerator*b.denominator-b.numerator*a.denominator;

export function cost(kind:Objective,{numerator:p,denominator:q}:Fraction):Fraction{
  if(kind==='quadratic')return fraction(p*p,q*q);
  if(kind==='unequal-wells')return fraction(3n*p**4n-16n*p**3n*q+18n*p*p*q*q,q**4n);
  throw new InputError('Choose a listed cost.');
}
export function slope(kind:Objective,{numerator:p,denominator:q}:Fraction):Fraction{
  if(kind==='quadratic')return fraction(2n*p,q);
  if(kind==='unequal-wells')return fraction(12n*p*(p-q)*(p-3n*q),q**3n);
  throw new InputError('Choose a listed cost.');
}
export function gradientStep(kind:Objective,x:Fraction,eta:Fraction,error:Fraction){
  if(eta.numerator<=0n)throw new InputError('Choose a positive step size.');
  const trueSlope=slope(kind,x),estimatedSlope=add(trueSlope,error);
  const next=subtract(x,scale(eta,estimatedSlope)),before=cost(kind,x),after=cost(kind,next);
  const change=compare(after,before);
  return {trueSlope,estimatedSlope,next,before,after,trend:change<0n?'Decreased':change>0n?'Increased':'Unchanged'};
}

export const mathLab:MathLab={
  controls:[
    {key:'kind',label:'True cost D(x)',initial:'quadratic',options:[{value:'quadratic',label:'x² (one valley)'},{value:'unequal-wells',label:'3x⁴ − 16x³ + 18x² (two unequal valleys)'}]},
    {key:'x',label:'Starting point x',initial:'2',hint:'Enter a whole number or fraction like 1/2.'},
    {key:'eta',label:'Step size η',initial:'1/4',hint:'Positive whole number or fraction.'},
    {key:'noise',label:'Error added to the slope',initial:'0',hint:'Signed whole number or fraction. All input numerators/denominators at most 1000 in size.'},
  ],
  run:({kind,x,eta,noise})=>{
    const r=gradientStep(kind as Objective,parseRational(x,'Starting point'),parseRational(eta,'Step size'),parseRational(noise,'Slope error'));
    return [
      {label:'True starting cost',value:fractionText(r.before)},
      {label:'True slope',value:fractionText(r.trueSlope)},
      {label:'Slope used for the update',value:fractionText(r.estimatedSlope)},
      {label:'Next point',value:fractionText(r.next)},
      {label:'True cost at next point',value:fractionText(r.after)},
      {label:'True cost change',value:r.trend},
      {label:'Precision',value:'Exact rational arithmetic; added error is a chosen value, not sampled shots.'},
    ];
  }
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Next point")?.value;
const guessChoices = ["3", "1", "0"] as const;
export const guess = makeGuess({
  question: "For f(x) = x², start at x = 2 with step size 1/4 and no slope error. What is the next point?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At the starting x and step size, gradient descent subtracts (1/4) × 4 from 2.",
});
