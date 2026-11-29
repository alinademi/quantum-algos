import { matMul,dagger } from '../quantum.ts';
import { choice,op,sequence,product,probability,row,matrixGap,eye,complex,type Lab } from './gate-lab.ts';
import { block } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('a','First diagonal entry',['0.5','-1','0','1']),choice('b','Second entry',['-0.5','-1','0','1']),choice('input','Target',['+','0','1','+i'])],run:v=>{
 const u=block(+v.a,+v.b),s=sequence(product('0',v.input),[op('Block encoding',u,0,1)],'The helper 0 sector carries A applied to the target without renormalizing it.',undefined,[0]);const end=s.at(-1)!,state=end.state!;end.rows!.push(row('Helper 0 output amplitudes (target 0, 1)',state.slice(0,2).map(complex).join(', ')),row('Helper 1 output amplitudes (target 0, 1)',state.slice(2).map(complex).join(', ')),row('Matrix unitary check error',matrixGap(matMul(dagger(u),u),eye(4))),row('Probability of helper 0',probability(s.at(-1)!.state!,0,0)));return s;}};
