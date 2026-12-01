import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('p','First eigenvalue',['0.5','0','0.25','0.75','1'])],run:v=>{
 const p=+v.p,q=1-p,purity=p*p+q*q;return [distribution('Independent-copy outcomes','If measured separately in the known eigenbasis.',['00','01','10','11'],[p*p,p*q,p*q,q*q]),distribution('Collective SWAP measurement','Project into the symmetric or antisymmetric subspace.',['symmetric','antisymmetric'],[(1+purity)/2,(1-purity)/2],[row('SWAP expectation / purity',purity)])].map(step=>({...step,start:'two independent copies of diag('+v.p+', '+(1-+v.p)+')'}));
}};

const steps = lab.run({...defaults(lab), ...{}});
export const guess = makeGuess({
 question: "For an equal mixture, what is the antisymmetric probability?",
 choices: ["0.25","0.5","0"],
 answer: steps.at(-1)!.distribution!.p[1]===.25?0:-1,
 why: "Purity is one half, giving one quarter antisymmetric probability.",
});
