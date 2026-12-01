import { makeGuess } from '../guess.ts';
import { normalize,scale } from '../quantum.ts';
import { choice,ket,stateStep,row,fidelity,type Lab } from './gate-lab.ts';
export function inversePolynomial(x:number,d:number){
 if(!Number.isFinite(x)||Math.abs(x)>1||!Number.isSafeInteger(d)||d<1)throw new RangeError('invalid inverse polynomial setting');
 if(x===0)return 0; if(Math.abs(x)===1)return x;
 // Stable near zero; avoid subtracting two nearly equal numbers.
 if(x*x===0)return d*x;
 return -Math.expm1(d*Math.log1p(-x*x))/x;
}

// CKS Lemmas 18–19: expand f_b in odd Chebyshev polynomials and retain
// the first d coefficients. b is chosen for absolute inverse error 0.01
// in the untruncated source polynomial, not the truncated result.
export function chebyshevBase(a:number){if(!Number.isFinite(a)||a<=0||a>1)throw new RangeError('invalid spectral gap');return Math.ceil(Math.log(1/(.01*a))/(a*a));}
export function chebyshevCoefficients(b:number,d:number){
 if(!Number.isSafeInteger(b)||b<1||b>100000||!Number.isSafeInteger(d)||d<1)throw new RangeError('invalid Chebyshev terms');
 // Relative binomial weights start at their mode, avoiding underflow at the left tail.
 const weights=[1];for(let i=1;i<=b;i++)weights.push(weights[i-1]*(b-i+1)/(b+i));
 const total=1+2*weights.slice(1).reduce((s,w)=>s+w,0);
 let tail=0;const coefficients=Array(b).fill(0);
 for(let j=b-1;j>=0;j--){tail+=weights[j+1]/total;coefficients[j]=4*(-1)**j*tail;}
 return coefficients.slice(0,d);
}
export function chebyshevInverse(x:number,coefficients:number[]){
 if(!Number.isFinite(x)||Math.abs(x)>1||!coefficients.length||!coefficients.every(Number.isFinite))throw new RangeError('invalid Chebyshev evaluation');
 if(x===0)return 0; // odd polynomial; exact cancellation
 return coefficients.reduce((sum,c,j)=>sum+c*Math.cos((2*j+1)*Math.acos(x)),0);
}
export const lab:Lab={controls:[choice('a','Smaller eigenvalue',['0.25','0.5','0.75','1']),choice('d','Retained terms',['1','2','4','8','16','32','64']),choice('input','Input',['+','0','1','+i'])],run:v=>{
 if(!lab.controls.every(c=>c.options.some(o=>o.value===v[c.key])))throw new RangeError('unknown inverse approximation setting');
 const a=+v.a,d=+v.d,s=ket(v.input),target=normalize([scale(s[0],1/a),s[1]]),result=normalize([scale(s[0],inversePolynomial(a,d)),scale(s[1],inversePolynomial(1,d))]);
 const b=chebyshevBase(a),fullCoefficients=chebyshevCoefficients(b,b),coefficients=fullCoefficients.slice(0,d),g=(x:number)=>chebyshevInverse(x,coefficients),cheb=normalize([scale(s[0],g(a)),scale(s[1],g(1))]);
 // At x=1 the full polynomial equals 1 exactly. Sum the omitted tail
 // instead of subtracting near-equal floats to preserve genuine tiny errors.
 const error1=Math.abs(fullCoefficients.slice(d).reduce((s,c)=>s+c,0));
 const errorA=a===1?error1:d>=b?(1-a*a)**b:Math.abs(1-a*g(a));
 const fmtError=(x:number)=>x===0?'0':Number(x.toPrecision(8)).toString();
 // Gram determinant identity for normalized two-component vectors gives
 // the infidelity directly, with no subtraction from a rounded 1.
 const infidelity=(pa:number,p1:number,difference:number)=>a===1||v.input==='0'||v.input==='1'?0:(a*difference)**2/((1+a*a)*(pa*pa+(a*p1)**2));
 const geometricError=(1-a*a)**d,chebDifference=g(1)-(a*g(a));
 const chebInfidelity=infidelity(a*g(a),g(1),chebDifference);
 return [stateStep('Exact normalized solution','Reference computed by direct inversion.',target),stateStep('Geometric polynomial solution','Classically evaluated spectral polynomial, normalized for comparison. No physical success probability is implied.',result,[row('Relative inverse error at a',fmtError((1-a*a)**d)),row('Solution fidelity |⟨ψ|φ⟩|²',Math.min(1,fidelity(result,target))),row('Solution infidelity',fmtError(infidelity(1-geometricError,1,geometricError))),row('Polynomial degree',2*d-1)]),stateStep('Chebyshev-truncated solution','CKS expansion of the longer geometric polynomial; retaining fewer odd terms lowers its degree. No physical success probability is implied.',cheb,[row('Chebyshev source terms',b),row('Chebyshev degree',2*coefficients.length-1),row('Chebyshev relative error at a',fmtError(errorA)),row('Chebyshev relative error at 1',fmtError(error1)),row('Chebyshev solution fidelity |⟨ψ|φ⟩|²',Math.min(1,fidelity(cheb,target))),row('Chebyshev solution infidelity',fmtError(chebInfidelity))])].map(step=>({...step,start:'right-hand side |'+v.input+'⟩'}));
}};

const example=lab.run({a:'0.25',d:'16',input:'+'}),gError=Number(example[1].rows!.find(r=>r.label==='Relative inverse error at a')!.value),cError=Number(example[2].rows!.find(r=>r.label==='Chebyshev relative error at a')!.value);
export const guess=makeGuess({question:'At eigenvalue 0.25 and 16 terms, which approximation has smaller scalar error there?',choices:['Geometric','Chebyshev','Same error'],answer:gError<cError?0:cError<gError?1:2,why:'Choose 0.25 and 16 terms. The truncated Chebyshev series uses a much longer source series to get a better approximation at that eigenvalue.'});
