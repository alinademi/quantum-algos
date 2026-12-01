import test from 'node:test';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { addOps, compareGate, compareOps, qftOps, fourierAddOps } from './quantum-arithmetic.ts';

import { checkLabs,close,state } from './gate-lab-checks.ts';
await checkLabs(['quantum-arithmetic']);
test('arithmetic: all accumulator basis values and all comparator flags, including overflow',()=>{
 for(let a=0;a<4;a++)for(let b=0;b<8;b++)state(g.runOps(q.basis(5,8*a+b),addOps),q.basis(5,8*a+((a+b)%8)));
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let t=0;t<2;t++){const start=q.basis(5,8*a+2*b+t),expected=q.basis(5,8*a+2*b+(t^+(a<b)));state(g.apply(start,compareGate),expected);state(g.runOps(start,compareOps),expected);}
});
test('QFT phases implement exact modular addition on every basis input',()=>{for(let a=0;a<4;a++)for(let b=0;b<8;b++){const start=q.basis(5,8*a+b);const expected=q.basis(5,8*a+((a+b)%8));const transformed=g.runOps(start,qftOps);for(let y=0;y<8;y++)close(q.abs(q.sub(transformed[8*a+y],q.scale(q.expi(2*Math.PI*b*y/8),1/Math.sqrt(8)))),0);state(g.runOps(start,fourierAddOps),expected);}});

test('Cuccaro MAJ/UMA adds on all 64 inputs and restores carry-in',async()=>{const {cuccaroOps}=await import('./quantum-arithmetic.ts');for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let cin=0;cin<2;cin++)for(let z=0;z<2;z++){const sum=a+b+cin;state(g.runOps(q.basis(6,16*a+4*b+2*cin+z),cuccaroOps),q.basis(6,16*a+4*(sum%4)+2*cin+(z^(sum>>2))));}});

test('the lab preserves coherent arithmetic outputs for all three adder choices',async()=>{const {lab}=await import('./quantum-arithmetic.ts');for(const mode of ['Add with Cuccaro','Add with carry','Add with QFT']){const r=lab.run({a:'+1',b:'01',mode}).at(-1)!;const indices=mode==='Add with Cuccaro'?[parseInt('011000',2),parseInt('110001',2)]:[10,28];state(r.state!,Array.from({length:r.state!.length},(_,i)=>q.c(indices.includes(i)?Math.SQRT1_2:0)));close(Number(r.rows!.find(x=>x.label==='Output probability gap')!.value),0);}});

test('every arithmetic control setting has the correct coherent state and interpreted marginal rows',async()=>{
 const {lab,guess}=await import('./quantum-arithmetic.ts');
 const assert=(await import('node:assert/strict')).default;
 for(const a of ['00','01','10','11','+1','0+'])for(const b of ['00','01','10','11'])
 for(const mode of ['Add with Cuccaro','Add with carry','Add with QFT','Compare A < B']){
  const v={a,b,mode}, steps=lab.run(v), last=steps.at(-1)!;
  const cu=mode==='Add with Cuccaro', cmp=mode==='Compare A < B', B=parseInt(b,2);
  const expected=Array.from({length:cu?64:32},()=>q.c(0)), marginal=new Map<number,number>();
  const amplitude=a.includes('+')?Math.SQRT1_2:1;
  for(let A=0;A<4;A++){
   const bits=A.toString(2).padStart(2,'0');
   if([...a].some((v,j)=>v!=='+'&&v!==bits[j]))continue;
   const sum=A+B, result=cmp?+(A<B):sum;
   const i=cu?16*A+4*(sum%4)+(sum>>2):cmp?8*A+2*B+result:8*A+sum;
   expected[i]=q.c(amplitude);
   marginal.set(result,(marginal.get(result)??0)+amplitude**2);
  }
  state(last.state!,expected);
  const table=new Map(last.rows!.map(r=>[r.label,r.value]));
  assert.equal(table.get('Read result wires'),cu?'q5 q2 q3':cmp?'q4':'q2 q3 q4');
  for(let i=0;i<(cmp?2:8);i++){
   const label=i.toString(2).padStart(cmp?1:3,'0'),p=marginal.get(i);
   if(p===undefined){
    assert.equal(table.has('P(result '+label+')'),false);
    assert.equal(table.has('Arithmetic prediction '+label),false);
   }else{
    close(Number(table.get('P(result '+label+')')),p);
    close(Number(table.get('Arithmetic prediction '+label)),p);
   }
  }
  close(Number(table.get('Output probability gap')),0);
  if(cu)close(Number(table.get('Helper q4 P(0)')),1);
  if(mode==='Add with QFT'){
   const raw=g.sequence(steps[0].state!,fourierAddOps);
   for(let j=0;j<steps.length-1;j++)assert.deepEqual(steps[j].state,raw[j].state,'intermediate gates must remain unchanged');
   for(let i=0;i<expected.length;i++){
    if(expected[i].re===0)assert.deepEqual(last.state![i],q.c(0),'proven impossible outputs must be exactly zero');
    else assert.deepEqual(last.state![i],raw.at(-1)!.state![i],'supported complex amplitudes must be the actual gate output');
   }
  }
 }
 assert.equal(guess.choices[guess.answer],'100');
});
