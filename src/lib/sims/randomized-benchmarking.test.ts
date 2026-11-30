import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './randomized-benchmarking.ts';
import { c, scale, add, matMul, dagger, mul, H, S, I, X, Y, Z, rng, abs2, type Matrix } from '../quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('apply repeated depolarization to a Z signal and recover average fidelity',()=>{
 for(const v of all()){
  const f=+v.f,m=+v.m,vis=+v.v,r=out(v);let z=vis;for(let i=0;i<m;i++)z*=f;
  close(+r['Survival at m'],(1+z)/2);close(+r['Survival at m+1'],(1+z*f)/2);close(+r['Recovered decay parameter f'],f);
  close(+r['Average Clifford gate infidelity'],1-(1+f)/2);
  assert.ok(+r['Survival at m']>=+r['Survival at m+1']-1e-9);
 }
 assert.equal(guess.choices[guess.answer],'1%');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});

// Independent check: explicit single-qubit Clifford group (24 elements from H and S), random sequences with the exact inverse,
// depolarizing noise given by Kraus operators after every random gate, and F_avg computed from the Kraus operators.
const key=(m:Matrix)=>{ // matrix modulo global phase
  let ph=c(1);for(const e of m.flat())if(abs2(e)>1e-9){ph=c(e.re/Math.sqrt(abs2(e)),-e.im/Math.sqrt(abs2(e)));break;}
  return m.flat().map(e=>{const z=mul(ph,e);return Math.round(z.re*1e6)+','+Math.round(z.im*1e6);}).join(';');
};
function cliffords():Matrix[]{
  const seen=new Map<string,Matrix>([[key(I),I]]);let frontier=[I];
  while(frontier.length){const next:Matrix[]=[];for(const g of frontier)for(const gen of [H,S]){const h=matMul(gen,g),k=key(h);if(!seen.has(k)){seen.set(k,h);next.push(h);}}frontier=next;}
  return [...seen.values()];
}
const rho=(vis:number):Matrix=>[[c((1+vis)/2),c(0)],[c(0),c((1-vis)/2)]];
const conjugate=(K:Matrix,r:Matrix)=>matMul(matMul(K,r),dagger(K));
const addM=(a:Matrix,b:Matrix):Matrix=>a.map((row,i)=>row.map((x,j)=>add(x,b[i][j])));
test('random Clifford sequences with depolarizing noise reproduce f^m survival and F_avg from Kraus operators',()=>{
 const G=cliffords();assert.equal(G.length,24);
 const keys=new Set(G.map(key));
 const rand=rng(7);
 for(const f of [0.9,0.95,0.98,1]){
  const p=3*(1-f)/4,kraus=[scale1(I,Math.sqrt(1-p)),scale1(X,Math.sqrt(p/3)),scale1(Y,Math.sqrt(p/3)),scale1(Z,Math.sqrt(p/3))];
  // average gate fidelity of the noise map: (sum |tr K|^2 + d)/(d^2+d), d=2
  const sumTr=kraus.reduce((a,K)=>a+abs2(add(K[0][0],K[1][1])),0),Favg=(sumTr+2)/6;
  for(const v of ['0.5','0.8','1']) for(const m of [1,5,10,20]){
   let mean=0;const N=30;
   for(let n=0;n<N;n++){
    let r=rho(+v),U:Matrix=I;
    for(let i=0;i<m;i++){
     const g=G[Math.floor(rand()*24)];U=matMul(g,U);
     r=conjugate(g,r);r=kraus.map(K=>conjugate(K,r)).reduce(addM);
    }
    const inv=dagger(U);assert.ok(keys.has(key(inv)));// the inverse is itself a Clifford
    r=conjugate(inv,r);mean+=r[0][0].re/N;
   }
   const lab=out({f:String(f),v,m:String(m)});
   close(mean,+lab['Survival at m'],1e-9);
  }
  const lab=out({f:String(f),v:'1',m:'5'});
  close(+lab['Average Clifford gate infidelity'],1-Favg,1e-9);
 }
});
function scale1(M:Matrix,k:number):Matrix{return M.map(r=>r.map(e=>scale(e,k)));}

// A non-depolarizing channel (amplitude damping) averaged exactly over the 24 Cliffords must become depolarizing,
// with the same average fidelity. Independent values: Kraus-trace fidelity of damping and f=(2s+s^2)/3 with s=sqrt(1-gamma) from its Bloch-vector action.
test('exact Clifford twirl turns amplitude damping into depolarizing noise with the same average fidelity',()=>{
 const G=cliffords();assert.equal(G.length,24);
 const sc=(M:Matrix,k:number):Matrix=>M.map(r=>r.map(e=>scale(e,k)));
 for(const gamma of [0.05,0.2,0.6]){
  const s=Math.sqrt(1-gamma);
  const K=[[[c(1),c(0)],[c(0),c(s)]],[[c(0),c(Math.sqrt(gamma))],[c(0),c(0)]]] as Matrix[];
  const damp=(r:Matrix)=>K.map(k=>conjugate(k,r)).reduce(addM);
  const twirl=(r:Matrix)=>G.map(g=>conjugate(dagger(g),damp(conjugate(g,r)))).map(m=>sc(m,1/24)).reduce(addM);
  const f=(2*s+s*s)/3;
  // the damping channel really is not depolarizing: it moves the maximally mixed state
  assert.ok(Math.abs(damp(sc(I,0.5))[0][0].re-0.5)>0.01);
  for(const P of [I,X,Y,Z]){
   const t=twirl(P),expect=P===I?P:sc(P,f);
   t.forEach((row,i)=>row.forEach((e,j)=>{close(e.re,expect[i][j].re,1e-12);close(e.im,expect[i][j].im,1e-12);}));
  }
  const sumTr=K.reduce((a,k)=>a+abs2(add(k[0][0],k[1][1])),0),Fdamp=(sumTr+2)/6;
  close((1+f)/2,Fdamp,1e-12);
 }
});
