import test from 'node:test';
import assert from 'node:assert/strict';
import { c, matMul, matVec, norm2, H, type Matrix } from '../quantum.ts';
import { entropyStudy, mathLab, guess } from './von-neumann-entropy.ts';
import { runMathLab, defaults } from './math-lab.ts';

const close=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
const independentEntropy=(xs:number[])=>xs.reduce((sum,x)=>x>0?sum-x*Math.log(x)/Math.LN2:sum,0);
test('all lab cases: physical spectrum agrees with trace and purity of independently built density matrix',()=>{
  for(const pc of mathLab.controls[0].options!) for(const rc of mathLab.controls[1].options!){
    const p=+pc.value,r=+rc.value,s=entropyStudy(p,r);
    const ket=[c(Math.sqrt(p)),c(0),c(0),c(Math.sqrt(1-p))];
    const pure=ket.map(x=>ket.map(y=>c(x.re*y.re)));
    const rho:Matrix=pure.map((row,i)=>row.map((x,j)=> c(x.re*(i===j?1:r))));
    const square=matMul(rho,rho);
    close(rho.reduce((a,row,i)=>a+row[i].re,0),1);
    close(s.spectrum.reduce((a,x)=>a+x,0),1);
    const purity=square.reduce((a,row,i)=>a+row[i].re,0);
    close(s.spectrum.reduce((a,x)=>a+x*x,0),purity);
    assert.ok(s.spectrum.every(x=>x>=0&&x<=1));
    close(s.localSpectrum[0],rho[0][0].re+rho[1][1].re);
    close(s.localSpectrum[1],rho[2][2].re+rho[3][3].re);
    assert.equal(s.pure,Math.abs(square.reduce((a,row,i)=>a+row[i].re,0)-1)<1e-10);
    assert.ok(s.jointEntropy>=0&&s.jointEntropy<=1+1e-10);
    assert.ok(s.jointEntropy<=s.zEntropy+1e-10);
    const rows=runMathLab(mathLab,{p:pc.value,r:rc.value});
    // Rank at most two and trace one: purity determines both eigenvalues.
    const gap=Math.sqrt(Math.max(0,Math.min(1,2*purity-1)));
    const joint=independentEntropy([(1+gap)/2,(1-gap)/2]);
    const local=independentEntropy([rho[0][0].re+rho[1][1].re,rho[2][2].re+rho[3][3].re]);
    const z=independentEntropy(rho.map((row,i)=>row[i].re));
    close(s.jointEntropy,joint);close(s.localEntropy,local);close(s.zEntropy,z);
    const read=(label:string)=>rows.find(row=>row.label===label)?.value;
    for(const [label,expected] of [['Joint von Neumann entropy',joint],['Entropy of either reduced state',local],['Shannon entropy of both Z-basis outcomes',z]] as const)
      assert.ok(Math.abs(Number(read(label)?.split(' ')[1])-expected)<=5e-7);
    if(s.pure) {
      close(s.entanglement!,local);
      assert.ok(Math.abs(Number(read('Entropy of entanglement')?.split(' ')[1])-local)<=5e-7);
    } else {
      assert.equal(s.entanglement,null);
      assert.match(read('Entropy of entanglement')!,/^Not defined/);
    }
  }
});
test('pure Bell, dephased pair, partially coherent pair and product boundary',()=>{
  assert.deepEqual(entropyStudy(.5,1).spectrum,[1,0,0,0]);
  close(entropyStudy(.5,1).jointEntropy,0);close(entropyStudy(.5,1).localEntropy,1);
  close(entropyStudy(.5,1).entanglement!,1);
  close(entropyStudy(.5,0).jointEntropy,1);assert.equal(entropyStudy(.5,0).entanglement,null);
  close(entropyStudy(.5,.5).jointEntropy,0.8112781244591328);
  close(entropyStudy(.25,1).entanglement!,0.8112781244591328);
  for(const r of [0,.5,1])for(const p of [0,1])close(entropyStudy(p,r).localEntropy,0);
  // A pure |+> qubit has random Z outcomes despite zero entropy.
  const plus=matVec(H,[c(1),c(0)]);close(norm2(plus),1);close(plus[0].re**2,.5);
  assert.throws(()=>entropyStudy(-1,1));assert.throws(()=>entropyStudy(.5,NaN));
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),r:'2'}));
  assert.equal(guess.choices[guess.answer],'≈ 0.000000 bits');
});

test('Given six-decimal output, when entropy is non-dyadic, then the shown value is within half a unit of the last place and the readout says so',()=>{
  const rows=runMathLab(mathLab,{p:'0.25',r:'1'});
  const exact=-.25*Math.log2(.25)-.75*Math.log2(.75);
  const displayed=Number(rows.find(row=>row.label==='Entropy of entanglement')!.value.split(' ')[1]);
  assert.ok(Math.abs(displayed-exact)>1e-10);
  assert.ok(Math.abs(displayed-exact)<=5e-7+1e-12);
  assert.match(rows.find(row=>row.label==='Precision')!.value,/within 5×10⁻⁷ of the exact one/);
});
