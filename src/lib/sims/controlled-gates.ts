import { makeGuess } from '../guess.ts';
import { P, X, Y, Z, RY, RZ, c, scale } from '../quantum.ts';
import { choice, product, cx, gate, op, control, deg, sequence, fullMatrix, matrixGap, matrixRows, apply, probability, row, type Lab, type Op, type Step, type Values } from './gate-lab.ts';
import { u as singleU } from './single-qubit-unitary.ts';
// For U=e^{i gamma} RZ(phi) RY(theta) RZ(lambda). B and A appear in time order.
const phaseGate=(t:number,w:number)=>op('P('+ +(t*180/Math.PI).toFixed(9)+'°)',P(t),w);
export function controlledEuler(theta:number,phi:number,lambda:number,gamma:number,on:number,controlWire=0,targetWire=1):Op[]{
 const degrees=(a:number)=>+(a*180/Math.PI).toFixed(12);
 // Round only the descriptive label, not the gate's numerical angle.
 const rz=(a:number)=>op('RZ('+degrees(a)+'°)',RZ(a),targetWire);
 const ry=(a:number)=>op('RY('+degrees(a)+'°)',RY(a),targetWire);
 const base=[rz((lambda-phi)/2),cx(controlWire,targetWire),rz(-(phi+lambda)/2),ry(-theta/2),cx(controlWire,targetWire),ry(theta/2),rz(phi),phaseGate(gamma,controlWire)];
 return on?base:[gate('X',controlWire),...base,gate('X',controlWire)];
}
export function implementation(name:string,theta:number,on:number,phi=0,lambda=0):Op[]{
 if(name==='C(U)')return controlledEuler(theta,phi,lambda,(phi+lambda)/2,on);
 const base=name==='CX'?[cx(0,1)]:name==='C(−X)'?[cx(0,1),gate('Z',0)]:name==='CZ'?[gate('H',1),cx(0,1),gate('H',1)]:name==='CY'?[gate('S†',1),cx(0,1),gate('S',1)]:[phaseGate(theta/2,0),phaseGate(theta/2,1),cx(0,1),phaseGate(-theta/2,1),cx(0,1)];
 return on?[...base]:[gate('X',0),...base,gate('X',0)];
}
// Exact support of RY(beta) RZ(alpha)|b> on the finite degree menu.
// RY uses half angles. For b=0/1 a component is zero iff the sine/cosine
// factor is zero. For b=± the two terms cancel only at beta=±90°
// and alpha=0 or 180° modulo 360, with the signs given below.
function ryzSupport(b:string,beta:number,alpha:number):boolean[]{
 if(b==='0')return [beta!==180,beta!==0];
 if(b==='1')return [beta!==0,beta!==180];
 const phase=((alpha%360)+360)%360;
 if(Math.abs(beta)===90&&(phase===0||phase===180)){
  const sign=(b==='+'?1:-1)*(phase===0?1:-1)*Math.sign(beta);
  return [sign!==1,sign!==-1];
 }
 return [true,true];
}

// A controlled Euler circuit has no mixing between the two control branches.
// After the first Z pair the inactive branch is RZ(-phi), the active branch
// X RZ(lambda). The two Y halves combine to I or RY(theta), respectively.
// This determines exact support at every displayed prefix. Retain every
// numerical nonzero amplitude permitted by that algebra; do not threshold.
function exactEulerSupport(steps:Step[],v:Values):void{
 if(v.name!=='C(U)'||!['0','45','90','180'].includes(v.angle)||
    !['0','45','90'].includes(v.phi)||!['0','60','180'].includes(v.lambda)||
    !['0','1','+'].includes(v.a)||!['0','1','+','−'].includes(v.b)||
    !['0','1'].includes(v.on))return;
 const theta=+v.angle,phi=+v.phi,lambda=+v.lambda,open=v.on==='0';
 for(let i=1;i<steps.length;i++){
  const stage=i-(open?1:0),inside=open&&i<=8+1;
  const support=Array(4).fill(false);
  for(let original=0;original<2;original++){
   if(v.a!=='+'&&original!==+v.a)continue;
   const active=original===+v.on;
   let target=ryzSupport(v.b,0,0);
   if(stage>=4&&stage<=5)
    target=active?ryzSupport(v.b,theta/2,lambda):ryzSupport(v.b,-theta/2,-phi);
   if(stage>=6&&active)target=ryzSupport(v.b,theta,lambda);
   if(active&&stage>=2&&stage<=4)target=[target[1],target[0]];
   const control=inside?1-original:original;
   for(let j=0;j<2;j++)support[2*control+j]=target[j];
  }
  steps[i].state=steps[i].state!.map((z,j)=>{
   if(support[j])return z;
   if(Math.hypot(z.re,z.im)>1e-12)throw new Error("Controlled Euler support disagrees with circuit");
   return c(0);
  });
 }
}
export const lab:Lab={
 controls:[choice('a','Control',['+','0','1']),choice('b','Target',['0','1','+','−']),choice('name','Controlled gate',['CX','CY','CZ','CP','C(−X)','C(U)']),choice('angle','CP angle or U theta (degrees)',['90','45','180','0'],v=>v.name==='CP'||v.name==='C(U)'),choice('phi','U phi (degrees)',['45','0','90'],v=>v.name==='C(U)'),choice('lambda','U lambda (degrees)',['60','0','180'],v=>v.name==='C(U)'),choice('on','Activate on',['1','0'])],
 run:v=>{const t=deg(v.angle),phi=deg(v.phi),lambda=deg(v.lambda),on=+v.on,u=({CX:X,CY:Y,CZ:Z,CP:P(t),'C(−X)':X.map(r=>r.map(z=>scale(z,-1))),'C(U)':singleU(t,phi,lambda)})[v.name]!;const ops=implementation(v.name,t,on,phi,lambda);const s=sequence(product(v.a,v.b),ops,'Decomposed controlled gate. The final row predicts the control odds if H is applied before measurement.');exactEulerSupport(s,v);s.at(-1)!.rows=[row('Direct vs decomposition matrix gap',matrixGap(fullMatrix(2,ops),control(u,1,on))),...matrixRows(control(u,1,on)).map(r=>({...r,label:'Direct '+r.label.toLowerCase()})),...matrixRows(fullMatrix(2,ops)).map(r=>({...r,label:'Built '+r.label.toLowerCase()})),row('Control P(1) if H then measurement',probability(apply(s.at(-1)!.state!,gate('H',0)),0))];return s;}
};

const minusX=lab.run({a:'+',b:'+',name:'C(−X)',angle:'90',phi:'45',lambda:'60',on:'1'}).at(-1)!;
const controlAfterH=probability(apply(minusX.state!,gate('H',0)),0);
export const guess=makeGuess({question:'Start both wires in +, apply C(−X), then H on the control. What is the ideal chance of reading 1 on the control?',choices:['0%','50%','100%'],answer:Math.round(2*controlAfterH),why:'Unlike CX on this input, C(−X) changes the relative sign of the control branches. The final H sends the control to 1.'});
