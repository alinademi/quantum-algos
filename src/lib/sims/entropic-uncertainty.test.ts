import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './entropic-uncertainty.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { add, mul, conj, abs2, inner, scale, tensor, kron, matMul, ket0, ket1, plus, minus, I, type Matrix, type State } from '../quantum.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
// Independent construction: build rho_AB from the ket with quantum.ts, measure A by projectors, take eigenvalues
// (Jacobi, real symmetric) and partial traces. Nothing here uses the sim's formulas.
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
const addM=(a:Matrix,b:Matrix):Matrix=>a.map((r,i)=>r.map((z,j)=>add(z,b[i][j])));
const proj=(v:State):Matrix=>v.map(x=>v.map(y=>mul(x,conj(y))));
const ptraceA=(m:number[][])=>[[m[0][0]+m[2][2],m[0][1]+m[2][3]],[m[1][0]+m[3][2],m[1][1]+m[3][3]]];
const ptraceB=(m:number[][])=>[[m[0][0]+m[1][1],m[0][2]+m[1][3]],[m[2][0]+m[3][1],m[2][2]+m[3][3]]];
const measureA=(rho:Matrix,basisKets:State[])=>basisKets.map(k=>{const P=kron(proj(k),I);return matMul(P,matMul(rho,P));}).reduce(addM);
test('eigenvalue helper matches a known spectrum',()=>{
  const e=eigs([[2,1],[1,2]]).sort((a,b)=>a-b);close(e[0],1);close(e[1],3);
});
test('uncertainty with memory from rho_XB, rho_ZB and rho_B built from the ket',()=>{
  for(const v of all()){
    const p=+v.p,r=out(v);
    const a=tensor(ket0(),ket0()),b=tensor(ket1(),ket1()),psi:State=a.map((x,i)=>add(scale(x,Math.sqrt(p)),scale(b[i],Math.sqrt(1-p))));
    const rho=proj(psi),rhoZB=re(measureA(rho,[ket0(),ket1()])),rhoXB=re(measureA(rho,[plus(),minus()])),rhoAB=re(rho);
    const rhoB=ptraceA(rhoAB),sB=S(rhoB);
    const hX=S(ptraceB(rhoXB)),hZ=S(ptraceB(rhoZB));
    const sXgB=S(rhoXB)-sB,sZgB=S(rhoZB)-sB,sAgB=S(rhoAB)-sB;
    let c2=0;for(const x of [plus(),minus()])for(const z of [ket0(),ket1()])c2=Math.max(c2,abs2(inner(x,z)));
    const bound=Math.log2(1/c2);
    close(+r['H(X)'],hX);close(+r['H(Z)'],hZ);close(+r['S(X|B)'],sXgB);close(+r['S(Z|B)'],sZgB);
    close(+r['Sum without memory'],hX+hZ);close(+r['Sum with memory'],sXgB+sZgB);
    close(+r['Bound without memory'],bound);close(+r['Bound with memory'],bound+sAgB);
    assert.ok(hX+hZ>=bound-1e-9);assert.ok(sXgB+sZgB>=bound+sAgB-1e-9);
  }
  assert.equal(guess.choices[guess.answer],'0 bits');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
