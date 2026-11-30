import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './entropy-family.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { c, add, mul, conj, scale, tensor, ket0, ket1, type Matrix, type State } from '../quantum.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
// Independent construction: build rho from the Bell ket and I/4 with quantum.ts, then take eigenvalues
// (Jacobi, real symmetric) and partial traces. Nothing here uses the sim's closed forms.
function eigs(m:number[][]):number[]{
  const n=m.length,a=m.map(r=>r.slice());
  for(let sweep=0;sweep<100;sweep++){
    let off=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)off+=a[i][j]**2;
    if(off<1e-30)break;
    for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){
      if(Math.abs(a[p][q])<1e-300)continue;
      const th=(a[q][q]-a[p][p])/(2*a[p][q]),t=(th>=0?1:-1)/(Math.abs(th)+Math.sqrt(th*th+1)),cs=1/Math.sqrt(t*t+1),sn=t*cs;
      for(let k=0;k<n;k++){const x=a[k][p],y=a[k][q];a[k][p]=cs*x-sn*y;a[k][q]=sn*x+cs*y;}
      for(let k=0;k<n;k++){const x=a[p][k],y=a[q][k];a[p][k]=cs*x-sn*y;a[q][k]=sn*x+cs*y;}
    }
  }
  return a.map((r,i)=>r[i]);
}
const S=(m:number[][])=>eigs(m).reduce((t,x)=>x>1e-13?t-x*Math.log2(x):t,0);
const re=(m:Matrix)=>m.map(r=>r.map(z=>{assert.ok(Math.abs(z.im)<1e-12);return z.re;}));
const bellState=(p:number):number[][]=>{
  const a=tensor(ket0(),ket0()),b=tensor(ket1(),ket1()),phi:State=a.map((x,i)=>scale(add(x,b[i]),Math.SQRT1_2));
  return re(phi.map((x,i)=>phi.map((y,j)=>add(scale(mul(x,conj(y)),p),c(i===j?(1-p)/4:0)))));
};
const ptraceA=(m:number[][])=>[[m[0][0]+m[2][2],m[0][1]+m[2][3]],[m[1][0]+m[3][2],m[1][1]+m[3][3]]];
const ptraceB=(m:number[][])=>[[m[0][0]+m[1][1],m[0][2]+m[1][3]],[m[2][0]+m[3][1],m[2][2]+m[3][3]]];
// Partial transpose on B: swap the B indices of the row and column.
const ptB=(m:number[][])=>m.map((r,i)=>r.map((_,j)=>m[(i&2)|(j&1)][(j&2)|(i&1)]));
test('eigenvalue helper matches a known spectrum',()=>{
  const e=eigs([[2,1],[1,2]]).sort((a,b)=>a-b);close(e[0],1);close(e[1],3);
});
test('entropies from eigenvalues and partial traces of the built state, including endpoints',()=>{
  for(const v of all()){
    const p=+v.p,r=out(v),rho=bellState(p),lam=eigs(rho);
    const sAB=S(rho),sA=S(ptraceB(rho)),sB=S(ptraceA(rho));
    let d=0,rev=0;for(const x of lam){if(x>1e-13)d+=x*Math.log2(x/.25);if(x>1e-13)rev+=.25*Math.log2(.25/x);else rev=Infinity;}
    close(+r['S(AB)'],sAB);close(+r['S(A)'],sA);close(+r['S(B)'],sB);close(+r['S(A|B)'],sAB-sB);
    close(+r['I(A:B)'],sA+sB-sAB);close(+r['D(ρ ‖ I/4)'],d);
    if(p===1)assert.equal(r['D(I/4 ‖ ρ)'],'∞');else close(+r['D(I/4 ‖ ρ)'],rev);
    assert.ok(+r['I(A:B)']>=-1e-9);
  }
  assert.equal(guess.choices[guess.answer],'−1 bit');
});
test('negative S(A|B) implies entanglement (PPT test), and the converse fails at p = 1/2',()=>{
  for(const v of all()){
    const p=+v.p,rho=bellState(p),sAgB=S(rho)-S(ptraceA(rho));
    const entangled=Math.min(...eigs(ptB(rho)))<-1e-12; // exact for two qubits
    if(sAgB<-1e-9)assert.ok(entangled);
    if(!entangled)assert.ok(sAgB>=-1e-9);
  }
  const rho=bellState(.5),sAgB=S(rho)-S(ptraceA(rho));
  assert.ok(Math.min(...eigs(ptB(rho)))<-1e-12);
  assert.ok(sAgB>0);assert.ok(Math.abs(sAgB-0.549)<5e-4,String(sAgB));
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
