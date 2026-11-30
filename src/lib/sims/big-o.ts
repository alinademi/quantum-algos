import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const MAX_SIZE=128n;

export function parseSize(text:string):bigint{
  const value=text.trim();
  if(!/^\d{1,3}$/.test(value))throw new InputError('Enter a whole number of bits from 1 to 128 (up to three digits).');
  const n=BigInt(value);
  if(n<1n||n>MAX_SIZE)throw new InputError('Enter a whole number of bits from 1 to 128.');
  return n;
}
export function counts(n:bigint){
  if(n<1n||n>2n*MAX_SIZE)throw new InputError('Input size must be from 1 to 256 bits.');
  return {linear:n,quadratic:n*n,exponential:2n**n,linearWithFactor:100n*n};
}
export const mathLab:MathLab={
  controls:[{key:'n',label:'Input size n (bits)',initial:'8',hint:'Whole number from 1 to 128 (up to three digits).'}],
  run:({n:text})=>{
    const n=parseSize(text), here=counts(n), doubled=counts(2n*n);
    return [
      {label:'Input size n; then 2n',value:n+'; '+2n*n},
      {label:'Linear n; then 2n',value:here.linear+'; '+doubled.linear},
      {label:'Quadratic n²; then (2n)²',value:here.quadratic+'; '+doubled.quadratic},
      {label:'Exponential 2ⁿ; then 2²ⁿ',value:here.exponential+'; '+doubled.exponential},
      {label:'Linear with factor 100n; then 200n',value:here.linearWithFactor+'; '+doubled.linearWithFactor},
      {label:'Precision',value:'Exact counts, not measured time or a prediction for a real algorithm.'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Quadratic n²; then (2n)²")?.value;
const guessChoices = ["8; 16", "64; 256", "64; 128"] as const;
export const guess = makeGuess({
  question: "At n = 8, what are the exact quadratic counts n² and (2n)²?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With the starting n = 8, doubling n multiplies its square by four.",
});
