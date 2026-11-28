import { c,normalize,scale } from '../quantum.ts';
import { choice,ket,stateStep,row,fidelity,type Lab } from './gate-lab.ts';
export const inversePolynomial=(x:number,d:number)=>(1-(1-x*x)**d)/x;
export const lab:Lab={controls:[choice('a','Smaller eigenvalue',['0.25','0.5','0.75','1']),choice('d','Number of terms',['1','2','4','8','16']),choice('input','Input',['+','0','1','+i'])],run:v=>{
 const a=+v.a,d=+v.d,s=ket(v.input),target=normalize([scale(s[0],1/a),s[1]]),result=normalize([scale(s[0],inversePolynomial(a,d)),scale(s[1],inversePolynomial(1,d))]);
 return [stateStep('Exact normalized solution','Reference computed by direct inversion.',target),stateStep('Polynomial solution','Classically evaluated spectral polynomial, normalized for comparison. No physical success probability is implied.',result,[row('Relative inverse error at a',(1-a*a)**d),row('Solution fidelity',fidelity(result,target)),row('Polynomial degree',2*d-1)])].map(step=>({...step,start:'right-hand side |'+v.input+'⟩'}));
}};
