import { c, expi, scale, kron, abs,mul,sub, X,Z, probs, type Matrix } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice, bstate, product, op, phaseRotation, sequence, inverse, SWAP, deg, eye, row, type Lab } from './gate-lab.ts';
export function family(name:string,t:number,p:number):Matrix {
 if(name==='SWAP')return SWAP;
 if(name==='iSWAP')return [[c(1),c(0),c(0),c(0)],[c(0),c(0),c(0,1),c(0)],[c(0),c(0,1),c(0),c(0)],[c(0),c(0),c(0),c(1)]];
 if(name==='√SWAP')return eye(4).map((r,i)=>r.map((x,j)=>({re:(x.re+SWAP[i][j].re)/2,im:(x.re-SWAP[i][j].re)/2})));
 if(name==='fSim'){const {re:co,im:si}=expi(t);return [[c(1),c(0),c(0),c(0)],[c(0),c(co),c(0,-si),c(0)],[c(0),c(0,-si),c(co),c(0)],[c(0),c(0),c(0),expi(-p)]];}
 if(name==='ECR')return [[c(0),c(0),c(1),c(0,1)],[c(0),c(0),c(0,1),c(1)],[c(1),c(0,-1),c(0),c(0)],[c(0,-1),c(1),c(0),c(0)]].map(r=>r.map(x=>scale(x,Math.SQRT1_2)));
 return phaseRotation(kron(name==='RZZ'?Z:X,name==='RZZ'?Z:X),t/2);
}
export const lab:Lab={
 controls:[choice('name','Gate family',['√SWAP','iSWAP','SWAP','RXX','RZZ','MS (XX convention)','fSim','ECR']),choice('start','Start state',['01','++','00','10','11','+0','0+']),choice('theta','θ (degrees, for rotations and fSim)',['90','45','180','0'],v=>['RXX','RZZ','MS (XX convention)','fSim'].includes(v.name)),choice('phi','φ (degrees, fSim only)',['45','0','90','180'],v=>v.name==='fSim'),choice('second','Second operation',['Inverse','Same gate'])],
 run:v=>{const angleLabel=['RXX','RZZ','MS (XX convention)','fSim'].includes(v.name)?'('+v.theta+'°'+(v.name==='fSim'?', '+v.phi+'°':'')+')':'';const g=op((v.name==='MS (XX convention)'?'MS':v.name)+angleLabel,family(v.name,deg(v.theta),deg(v.phi)),0,1);return sequence(v.start.includes('+')?product(...v.start):bstate(v.start),[g,...(v.second==='Same gate'?[g]:inverse([g]))],v.second==='Same gate'?(v.name==='√SWAP'?'Two √SWAPs give SWAP.':'Applied the same gate twice; the result depends on this gate and its angles.'):'The exact adjoint restores the input; hardware errors are not simulated.').map(s=>{const [a,b,c,d]=s.state!;return {...s,rows:[...(s.rows??[]),row('Concurrence (0 product, 1 maximal)',2*abs(sub(mul(a,d),mul(b,c))))]};})}
};

const rzz=lab.run({name:'RZZ',start:'++',theta:'90',phi:'0',second:'Inverse'})[1];
const entangled=Number(rzz.rows!.find(r=>r.label.startsWith('Concurrence'))!.value)>0.5;
const uniform=probs(rzz.state!).every(p=>Math.abs(p-.25)<1e-12);
export const guess=makeGuess({question:'RZZ at 90° on |++⟩: what happens to entanglement and the four 0/1 probabilities?',choices:['No entanglement; equal probabilities','Entangles; equal probabilities','Entangles; unequal probabilities','No entanglement; unequal probabilities'],answer:uniform?(entangled?1:0):(entangled?2:3),why:'Choose RZZ, 90°, and ++. Only the joint phases change, so the four probabilities stay 1/4, but concurrence reaches 1.'});
