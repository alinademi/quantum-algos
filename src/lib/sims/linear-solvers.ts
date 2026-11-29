import { normalize,scale } from '../quantum.ts';
import { choice,ket,stateStep,row,fidelity,type Lab } from './gate-lab.ts';
export const inversePolynomial=(x:number,d:number)=>(1-(1-x*x)**d)/x;

// CKS Lemmas 18–19: expand f_b in odd Chebyshev polynomials and retain
// the first d coefficients. b is chosen for absolute inverse error 0.01
// in the untruncated source polynomial, not the truncated result.
export const chebyshevBase=(a:number)=>Math.ceil(Math.log(1/(.01*a))/(a*a));
export function chebyshevCoefficients(b:number,d:number){
 const weights=[2**(-2*b)];for(let k=1;k<=2*b;k++)weights.push(weights[k-1]*(2*b-k+1)/k);
 let tail=0;const coefficients=Array(b).fill(0);
 for(let j=b-1;j>=0;j--){tail+=weights[b+j+1];coefficients[j]=4*(-1)**j*tail;}
 return coefficients.slice(0,d);
}
export const chebyshevInverse=(x:number,coefficients:number[])=>coefficients.reduce((sum,c,j)=>sum+c*Math.cos((2*j+1)*Math.acos(x)),0);
export const lab:Lab={controls:[choice('a','Smaller eigenvalue',['0.25','0.5','0.75','1']),choice('d','Retained terms',['1','2','4','8','16','32','64']),choice('input','Input',['+','0','1','+i'])],run:v=>{
 const a=+v.a,d=+v.d,s=ket(v.input),target=normalize([scale(s[0],1/a),s[1]]),result=normalize([scale(s[0],inversePolynomial(a,d)),scale(s[1],inversePolynomial(1,d))]);
 const b=chebyshevBase(a),coefficients=chebyshevCoefficients(b,d),g=(x:number)=>chebyshevInverse(x,coefficients),cheb=normalize([scale(s[0],g(a)),scale(s[1],g(1))]);
 return [stateStep('Exact normalized solution','Reference computed by direct inversion.',target),stateStep('Geometric polynomial solution','Classically evaluated spectral polynomial, normalized for comparison. No physical success probability is implied.',result,[row('Relative inverse error at a',(1-a*a)**d),row('Solution fidelity |⟨ψ|φ⟩|²',fidelity(result,target)),row('Polynomial degree',2*d-1)]),stateStep('Chebyshev-truncated solution','CKS expansion of the longer geometric polynomial; retaining fewer odd terms lowers its degree. No physical success probability is implied.',cheb,[row('Chebyshev source terms',b),row('Chebyshev degree',2*coefficients.length-1),row('Chebyshev relative error at a',Math.abs(1-a*g(a))),row('Chebyshev relative error at 1',Math.abs(1-g(1))),row('Chebyshev solution fidelity |⟨ψ|φ⟩|²',fidelity(cheb,target))])].map(step=>({...step,start:'right-hand side |'+v.input+'⟩'}));
}};
