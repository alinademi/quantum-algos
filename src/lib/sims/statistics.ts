import { makeGuess } from '../guess.ts';
// Exact binomial tails and conservative integer-grid confidence limits.
// All tail comparisons, including the decision threshold, use BigInt.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { formatFraction, type Rational } from './probability.ts';
import { gcd, parseInteger } from './modular-arithmetic.ts';

export const GRID = 1_000_000n;
const MAX_SHOTS = 500;
function fraction(num:bigint,den:bigint): Rational {
  if(den<=0n)throw new InputError('The denominator must be positive.');
  const d=gcd(num,den);
  return {num:num/d,den:den/d};
}
function checkCounts(n:number,k:number) {
  if(!Number.isInteger(n)||n<1||n>MAX_SHOTS)throw new InputError('Choose 1 to '+MAX_SHOTS+' shots.');
  if(!Number.isInteger(k)||k<0||k>n)throw new InputError('The count of ones must be a whole number from 0 to the shot count.');
}
function checkProbability(p:Rational) {
  if(p.den<=0n||p.num<0n||p.num>p.den)throw new InputError('The probability must be between 0 and 1.');
}
export function parseProbability(text:string):Rational {
  const s=text.trim();
  let p:Rational;
  const f=s.match(/^(\d{1,8})\/(\d{1,8})$/),d=s.match(/^(\d?)(?:\.(\d{1,8}))?$/);
  if(f)p=fraction(BigInt(f[1]),BigInt(f[2]));
  else if(d&&s!==''){
    const decimals=d[2]??'',den=10n**BigInt(decimals.length);
    p=fraction(BigInt(d[1]||'0')*den+BigInt(decimals||'0'),den);
  }else throw new InputError('Enter a probability as a fraction, such as 1/2, or a decimal with up to 8 places.');
  checkProbability(p);return p;
}

export function estimate(n:number,k:number):Rational {
  checkCounts(n,k);return fraction(BigInt(k),BigInt(n));
}
export function samplingVariance(n:number,p:Rational):Rational {
  checkCounts(n,0);checkProbability(p);
  return fraction(p.num*(p.den-p.num),p.den*p.den*BigInt(n));
}

/** Numerators of inclusive binomial tails over common denominator p.den^n. */
export function binomialTails(n:number,k:number,p:Rational): {lower:bigint;upper:bigint;den:bigint} {
  checkCounts(n,k);checkProbability(p);
  const a=p.num,b=p.den-a,den=p.den**BigInt(n);
  if(a===0n)return {lower:den,upper:k===0?den:0n,den};
  if(b===0n)return {lower:k===n?den:0n,upper:den,den};
  let weight=b**BigInt(n),lower=0n,upper=0n;
  for(let j=0;j<=n;j++){
    if(j<=k)lower+=weight;
    if(j>=k)upper+=weight;
    // weight_j = choose(n,j)a^j b^(n-j). The update is exact integer division.
    if(j<n)weight=weight*BigInt(n-j)*a/(BigInt(j+1)*b);
  }
  return {lower,upper,den};
}

/** Equal-tailed (doubled smaller inclusive tail) p-value, capped at 1. */
export function equalTailPValue(n:number,k:number,p0:Rational):Rational {
  const {lower,upper,den}=binomialTails(n,k,p0);
  const twice=2n*(lower<upper?lower:upper);
  return fraction(twice<den?twice:den,den);
}

export function confidenceInterval(n:number,k:number,alpha:Rational):{lower:bigint;upper:bigint;den:bigint} {
  checkCounts(n,k);checkProbability(alpha);
  if(alpha.num===0n||alpha.num===alpha.den)throw new InputError('The significance level must be strictly between 0 and 1.');
  let lower=0n,upper=GRID;
  // For k>0 the upper tail increases strictly in p; bracket its root at alpha/2.
  if(k>0){
    let lo=0n,hi=GRID;
    while(hi-lo>1n){
      const mid=(lo+hi)/2n,t=binomialTails(n,k,{num:mid,den:GRID});
      if(t.upper*2n*alpha.den<=alpha.num*t.den)lo=mid;else hi=mid;
    }
    lower=lo; // floor on the grid, including equality.
  }
  // For k<n the lower tail decreases strictly in p; bracket its root at alpha/2.
  if(k<n){
    let lo=0n,hi=GRID;
    while(hi-lo>1n){
      const mid=(lo+hi)/2n,t=binomialTails(n,k,{num:mid,den:GRID});
      if(t.lower*2n*alpha.den<=alpha.num*t.den)hi=mid;else lo=mid;
    }
    upper=hi; // ceil on the grid, including equality.
  }
  return {lower,upper,den:GRID};
}
function gridText(x:bigint):string {
  return (x/GRID)+'.'+(x%GRID).toString().padStart(6,'0');
}
function radical(v:Rational):string {
  return v.num===0n?'0':'√('+formatFraction(v)+')';
}
function pText(p:Rational):string {
  const exact=formatFraction(p);
  if(exact.length<=32)return exact+' (exact)';
  if(p.num*GRID<p.den)return '0 < p-value < 0.000001';
  // Print nearest grid point, but do not imply a probability smaller than one is exact one.
  const nearest=(2n*p.num*GRID+p.den)/(2n*p.den);
  return '≈ '+gridText(nearest)+' (rounded to 6 decimal places)';
}
export function rejectNull(pValue:Rational,alpha:Rational):boolean {
  // Strict threshold matches the inclusive closed confidence interval.
  return pValue.num*alpha.den<alpha.num*pValue.den;
}

export const mathLab:MathLab={
  controls:[
    {key:'n',label:'Number of shots n',initial:'10',hint:'1 to '+MAX_SHOTS+' independent shots with the same probability.'},
    {key:'k',label:'Count of ones k',initial:'10',hint:'A whole number from 0 to n.'},
    {key:'p0',label:'Claimed probability p₀',initial:'1/2',hint:'Enter a probability from 0 to 1, as a decimal (up to eight places) or fraction (up to eight digits per part).'},
    {key:'confidence',label:'Confidence level',initial:'95',options:[{value:'90',label:'90%'},{value:'95',label:'95%'},{value:'99',label:'99%'}]},
  ],
  run:values=>{
    const n=Number(parseInteger(values.n,'Number of shots',3)),k=Number(parseInteger(values.k,'Count of ones',3));
    const p0=parseProbability(values.p0),alpha=fraction(100n-BigInt(values.confidence),100n);
    const phat=estimate(n,k),p=equalTailPValue(n,k,p0),interval=confidenceInterval(n,k,alpha);
    return [
      {label:'Observed fraction of ones (sample mean)',value:formatFraction(phat)},
      {label:'Observed fraction minus the claimed probability',value:formatFraction(fraction(phat.num*p0.den-p0.num*phat.den,phat.den*p0.den))},
      {label:'Standard error if p₀ is true (exact)',value:radical(samplingVariance(n,p0))},
      {label:'Plug-in standard error estimate (exact)',value:radical(samplingVariance(n,phat))},
      {label:values.confidence+'% Clopper-Pearson confidence interval',value:'['+gridText(interval.lower)+', '+gridText(interval.upper)+'] (outward rounded)'},
      {label:'Equal-tailed two-sided p-value',value:pText(p)},
      {label:'Significance level α',value:formatFraction(alpha)},
      {label:'Decision for H₀: p = p₀',value:rejectNull(p,alpha)?'Reject at this level. The count is unusually extreme under the claim.':'Do not reject at this level. This is not proof of the claim.'},
      {label:'Precision and assumptions',value:'Exact rational tails; each confidence endpoint is rounded outward by less than 0.000001. Assumes a fixed shot count and independent shots sharing one fixed probability.'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Equal-tailed two-sided p-value")?.value;
const guessChoices = ["1/512 (exact)", "1/1024 (exact)", "0"] as const;
export const guess = makeGuess({
  question: "Under a fair independent coin model, what is the equal-tailed two-sided p-value for 10 ones in 10 fixed shots?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At the starting n = k = 10 and p₀ = 1/2, both all-zero and all-one outcomes have probability 1/1024, so the two-sided value doubles that.",
});
