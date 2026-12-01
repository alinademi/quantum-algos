import { X, P, expi, mul, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice, product, op, control, ccx, cx, gate, inverse, sequence, apply, row, type Lab, type Op } from './gate-lab.ts';

// Integer phase units of π/2^k let us retain exact cardinal phases after adding many terms.
type PhaseLadderOp = Op & { phaseUnits?: number };
function checkCount(k:number) {
 if(!Number.isInteger(k)||k<2||k>4)throw new RangeError('the lab supports 2, 3 or 4 controls');
}
// Exact no-scratch construction via the parity expansion of AND:
// 2^(m-1) AND(bits) = sum of (-1)^(|S|-1) XOR(bits in S), over nonempty subsets.
export function noScratch(controls:number[],target:number):PhaseLadderOp[]{
 checkCount(controls.length);
 const wires=[...controls,target],m=wires.length,ops:PhaseLadderOp[]=[gate('H',target)];
 if(new Set(wires).size!==m||wires.some(w=>!Number.isInteger(w)||w<0||w>=m))throw new RangeError('invalid wires');
 for(let mask=1;mask<2**m;mask++){
  const active=wires.filter((_,i)=>mask&(1<<i)),last=active.at(-1)!;
  const parity=active.slice(0,-1).map(w=>cx(w,last));
  const phaseUnits=active.length%2?1:-1;
  const angle=phaseUnits*Math.PI/2**(m-1);
  ops.push(...parity,{...op('P('+angle/Math.PI+'π)',P(angle),last),phaseUnits},...inverse(parity));
 }
 return [...ops,gate('H',target)];
}

/** Evaluate the same parity circuit gate by gate in an exact integer phase representation.
 * Between its two H gates, CNOT permutes amplitudes and accumulated phase units; each P adds
 * its signed unit to the one branch. Convert to complex floats only for display, not accumulation.
 * The total phase before the last H is exactly 0 or π; this keeps forbidden outcomes at zero
 * on the lab's basis and product preparations without clipping any small physical amplitude.
 */
export function phaseSequence(start:State,controls:number[],target:number){
 const ops=noScratch(controls,target),n=controls.length+1,denom=2**controls.length;
 if(start.length!==2**n)throw new RangeError('invalid phase-ladder state');
 const steps=sequence(start,ops,'The subset parity phases implement a multi-controlled Z, conjugated by H on the target. No extra wires are used.');
 let carrier=apply(start,ops[0]),units=carrier.map(()=>0);
 const bit=(i:number,w:number)=>((i>>(n-w-1))&1);
 const evaluate=()=>carrier.map((a,i)=>mul(a,expi(Math.PI*(((units[i]%(2*denom))+2*denom)%(2*denom))/denom)));
 steps[1].state=carrier;
 for(let j=1;j<ops.length-1;j++){
  const o=ops[j];
  if(o.phaseUnits!==undefined){units=units.map((u,i)=>u+o.phaseUnits!*bit(i,o.wires[0]));}
  else {
   // CNOT is its own inverse, so source index = output index XOR target mask if control is one.
   const [a,b]=o.wires;
   units=units.map((_,i)=>units[i^(bit(i,a)<<(n-b-1))]);
   carrier=apply(carrier,o);
  }
  steps[j+1].state=evaluate();
 }
 steps.at(-1)!.state=apply(evaluate(),ops.at(-1)!);
 return steps;
}
export function cleanScratch(k:number):Op[]{
 checkCount(k);
 const compute=k>2?[ccx(0,1,k+1),...Array.from({length:k-3},(_,i)=>ccx(k+1+i,2+i,k+2+i))]:[];
 const use=k===2?ccx(0,1,2):ccx(2*k-2,k-1,k);
 return [...compute,use,...compute.slice().reverse()];
}
export function costRows(k:number){
 checkCount(k);
 const ops=noScratch(Array.from({length:k},(_,i)=>i),k);
 return [row('Clean ladder: helper qubits',k-2),row('Clean ladder: Toffolis',cleanScratch(k).length),row('Clean ladder: CNOTs at 6 per Toffoli',6*cleanScratch(k).length),row('Shown phase ladder: helper qubits',0),row('Shown phase ladder: CNOTs',ops.filter(o=>o.name.startsWith('CNOT')).length),row('Shown phase ladder: phase gates',ops.filter(o=>o.name.startsWith('P(')).length),row('Shown phase ladder: H gates',2)];
}
export const lab:Lab={
 controls:[choice('count','Number of controls',['3','2','4']),choice('mode','Implementation',['Clean scratch','No scratch (phase ladder)','Direct gate']),choice('pattern','Control preparation',['All 1','First 0','First +']),choice('target','Target',['0','1'])],
 run:v=>{
  const n=+v.count;checkCount(n);
  const summary=(steps:ReturnType<typeof sequence>)=>{steps[0].rows=costRows(n);steps[0].note+=" Compare CNOT counts, not total hardware cost. The clean ladder also uses local gates within each Toffoli; other decompositions can cost less.";return steps;};
  const a=Array(n).fill('1'),controls=Array.from({length:n},(_,i)=>i);
  if(v.pattern!=='All 1')a[0]=v.pattern==='First 0'?'0':'+';
  const direct=op('Multi-controlled X',control(X,n),...controls,n);
  if(v.mode==='Direct gate')return summary(sequence(product(...a,v.target),[direct],'This is an abstract gate, not a native-gate cost.'));
  if(v.mode==='No scratch (phase ladder)'){
   const ops=noScratch(controls,n),s=phaseSequence(product(...a,v.target),controls,n);
   s.at(-1)!.rows=[row('Scratch qubits',0),row('CNOT count',ops.filter(o=>o.name.startsWith('CNOT')).length),row('Phase gates',ops.filter(o=>o.phaseUnits!==undefined).length),row('Hadamards',2)];
   return summary(s);
  }
  const ops=cleanScratch(n),s=sequence(product(...a,v.target,...Array(n-2).fill('0')),ops,'Every scratch wire returns to 0.');
  s.at(-1)!.rows=[row('Clean scratch qubits',n-2),row('Toffoli count',ops.length),row('CNOTs if each Toffoli uses 6',6*ops.length)];return summary(s);
 }
};
const count=Number(lab.run({count:'3',mode:'Clean scratch',pattern:'All 1',target:'0'}).at(-1)!.rows!.find(r=>r.label==='Toffoli count')!.value);
const choices=['1','3','5','7'];
export const guess=makeGuess({question:'With three controls and one clean helper, how many Toffoli gates does the shown ladder use?',choices,answer:choices.indexOf(String(count)),why:'Choose three controls and Clean scratch. One Toffoli computes the first AND, one uses it, and one clears the helper.'});
