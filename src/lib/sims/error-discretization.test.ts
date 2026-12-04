import test from 'node:test';
import assert from 'node:assert/strict';
import { c, I, X, Y, Z, RX, RY, RZ, dagger, matMul, apply1, tensor, cnot, normalize, norm2, inner, abs2, conj, add, mul, scale, type State, type Matrix } from '../quantum.ts';
import { axes, angles, discretize, guess, mathLab, type Axis, type Angle } from './error-discretization.ts';
import { starts, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const h=Math.SQRT1_2;
const inputs:Record<Start,State>={
  '0':[c(1),c(0)], '1':[c(0),c(1)], plus:[c(h),c(h)], minus:[c(h),c(-h)], 'plus-i':[c(h),c(0,h)], biased:[c(3/5),c(0,4/5)],
};
function near(a:number,b:number) { assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`); }
function same(a:State,b:State) {
  assert.equal(a.length,b.length);
  a.forEach((z,i)=>{near(z.re,b[i].re);near(z.im,b[i].im);});
}
function rotation(axis:Axis,angle:Angle):Matrix {
  const r=Number(angle)*Math.PI/180;
  if(axis==='X') return RX(r);
  if(axis==='Y') return RY(r);
  if(axis==='Z') return RZ(r);
  // Rotate the Z axis toward X before applying the rotation, then undo the basis change.
  const w=RY(Math.PI/4);
  return matMul(w,matMul(RZ(r),dagger(w)));
}
function coefficient(p:Matrix,u:Matrix) {
  // Hilbert-Schmidt inner product; independent of simulator's axis formula.
  return scale(p.flatMap((row,i)=>row.map((z,j)=>mul(conj(z),u[i][j]))).reduce(add,c(0)),1/2);
}
test('all inputs, axes and angles: independent gate evolution and helper readout',()=>{
  for(const start of starts) for(const axis of axes) for(const angle of angles) {
    const r=discretize(start,axis,angle),u=rotation(axis,angle);
    [I,X,Y,Z].forEach((p,i)=>{
      const v=coefficient(p,u);
      near(v.re,r.coefficients[i].re); near(v.im,r.coefficients[i].im);
    });
    const unitary=matMul(dagger(u),u);
    unitary.forEach((row,i)=>same(row,I[i]));
    const zeros=[c(1),c(0),c(0),c(0)];
    const encoded=cnot(cnot(tensor(inputs[start],zeros),0,1),0,2);
    same(r.input,inputs[start]); same(r.encoded,encoded);
    const damaged=apply1(encoded,u,1);
    same(r.damaged,damaged);
    let joint=tensor(damaged,zeros);
    for(const [control,target] of [[0,3],[1,3],[1,4],[2,4]]) joint=cnot(joint,control,target);
    for(const state of [encoded,damaged,joint])near(norm2(state),1);
    near(r.coefficients.reduce((s,z)=>s+abs2(z),0),1);
    let fidelity=0;
    const rows=runMathLab(mathLab,{start,axis,angle});
    for(const [s,b] of r.branches.entries()) {
      const bits=s.toString(2).padStart(2,'0');
      const projected=joint.filter((_,i)=>i%4===s), p=norm2(projected);
      near(b.p,p);
      assert.equal(rows.find(row=>row.label==='Ideal probability of syndrome '+bits)?.value,'≈ '+p.toFixed(6));
      if(p<1e-20) { assert.equal(b.repaired,null);assert.equal(b.fidelity,null);continue; }
      const wire=[null,2,0,1][s];
      const repaired=wire===null?normalize(projected):apply1(normalize(projected),X,wire);
      const f=abs2(inner(encoded,repaired));
      assert.ok(b.repaired);same(b.repaired,repaired); near(norm2(b.repaired),1);
      near(b.fidelity!,f);
      fidelity+=p*f;
      const row=rows.find(row=>row.label==='Squared fidelity given '+bits);
      assert.equal(row?.value,'≈ '+f.toFixed(6));
    }
    near(r.branches.reduce((sum,b)=>sum+b.p,0),1);
    near(r.fidelity,fidelity);
    assert.equal(rows.find(row=>row.label==='Squared fidelity after repair, syndrome ignored')?.value,'≈ '+fidelity.toFixed(6));
  }
});
test('computed guess; I and X coherent error repaired; Z shares 00 but damages the logical phase',()=>{
  const mixed=discretize('plus','XZ','90');
  near(mixed.branches[0].p,3/4); near(mixed.branches[3].p,1/4);
  near(mixed.branches[0].fidelity!,2/3); near(mixed.branches[3].fidelity!,1);
  near(mixed.fidelity,3/4);
  assert.equal(guess.choices[guess.answer],'3/4');
  for(const start of starts) for(const angle of angles)near(discretize(start,'X',angle).fidelity,1);
  const phase=discretize('plus','Z','180');
  near(phase.branches[0].p,1);near(phase.fidelity,0);
  assert.equal(runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Ideal probability of syndrome 00')?.value,'≈ 0.750000');
});
test('malformed settings and input contract',()=>{
  const d=defaults(mathLab);
  const invalidValues: Record<string, string>[] = [{...d,start:'bad'},{...d,axis:'I'},{...d,angle:'45'},{start:'plus',axis:'X'},{...d,extra:'0'}];
  for (const v of invalidValues)
    assert.throws(()=>runMathLab(mathLab,v),InputError);
  assert.throws(()=>discretize('plus','bad' as Axis,'90'),InputError);
});
