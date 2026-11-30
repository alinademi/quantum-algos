import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { fraction } from './matrices.ts';
import type { Fraction } from './matrices.ts';
import { parseInteger } from './vectors.ts';

export const fractionText=({numerator:n,denominator:d}:Fraction):string=>d===1n?String(n):n+'/'+d;
const magnitude=(n:bigint)=>n<0n?-n:n;
export type Curve='square'|'absolute';
export function differenceRates(curve:Curve,x:bigint,k:bigint){
  if(k<=0n)throw new InputError('The step denominator must be positive.');
  if(curve!=='square'&&curve!=='absolute')throw new InputError('Choose a listed curve.');
  // Evaluate at x and x ± 1/k with common denominator k² (or k for |x|).
  const base=x*k, at=(n:bigint)=>curve==='square'?n*n:magnitude(n), denom=curve==='square'?k:1n;
  const left=fraction(at(base)-at(base-1n),denom);
  const right=fraction(at(base+1n)-at(base),denom);
  const derivative=curve==='square'?2n*x:x===0n?null:x<0n?-1n:1n;
  return {left,right,derivative};
}
export const gradient=(x:bigint,y:bigint):[bigint,bigint]=>[2n*x,4n*y];

export const mathLab:MathLab={
  controls:[
    {key:'curve',label:'One-variable curve',initial:'square',options:[{value:'square',label:'f(x) = x²'},{value:'absolute',label:'f(x) = |x|'}]},
    {key:'x',label:'Position x',initial:'2',hint:'Whole number with at most nine digits.'},
    {key:'k',label:'Step denominator k (step = 1/k)',initial:'2',hint:'Positive whole number with at most nine digits; try a larger value.'},
    {key:'y',label:'Second coordinate y (for the gradient)',initial:'1',hint:'Whole number with at most nine digits.'},
  ],
  run:({curve,x,k,y})=>{
    const a=parseInteger(x,'Position x'),b=parseInteger(y,'Coordinate y'),step=parseInteger(k,'Step denominator');
    const result=differenceRates(curve as Curve,a,step);
    return [
      {label:'Step h',value:fractionText(fraction(1n,step))},
      {label:'Slope from the left',value:fractionText(result.left)},
      {label:'Slope from the right',value:fractionText(result.right)},
      {label:'Derivative at x',value:result.derivative===null?'Does not exist at the corner':String(result.derivative)},
      {label:'Gradient of F(x,y) = x² + 2y²',value:'('+gradient(a,b).join(', ')+')'},
      {label:'Precision',value:'Exact rational arithmetic'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Derivative at x")?.value;
const guessChoices = ["4", "7/2", "9/2"] as const;
export const guess = makeGuess({
  question: "For the starting curve f(x) = x² at x = 2, what is the exact derivative?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At x = 2 the derivative is 2x = 4; the left and right finite-step slopes need not equal it.",
});
