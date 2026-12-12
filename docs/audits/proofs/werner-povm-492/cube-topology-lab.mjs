import assert from 'node:assert/strict';
import {mathLab,guess} from '../../../../src/lib/sims/steering.ts';
import {runMathLab,InputError} from '../../../../src/lib/sims/math-lab.ts';

// Generate regular-polyhedron axes from all vertices, quotient antipodal pairs.
const phi=(1+Math.sqrt(5))/2;
const signs=[-1,1];
const cart=[[1,0,0],[0,1,0],[0,0,1]];
const cyclic=([x,y,z])=>[[x,y,z],[y,z,x],[z,x,y]];
const vertices=(a,b)=>signs.flatMap(s=>signs.flatMap(t=>cyclic([0,s*a,t*b])));
const axes=vs=>vs.filter(v=>v.find(x=>x!==0)>0).map(v=>v.map(x=>x/Math.hypot(...v)));
const families={
  2:[cart[0],cart[2]],3:cart,6:axes(vertices(1,phi)),
  10:axes([...vertices(1/phi,phi),...signs.flatMap(x=>signs.flatMap(y=>signs.map(z=>[x,y,z])))])
};
function bound(vs){
  let sums=[[0,0,0]];
  for(const v of vs)sums=sums.flatMap(u=>signs.map(s=>u.map((x,k)=>x+s*v[k])));
  return Math.max(...sums.map(v=>Math.hypot(...v)));
}
const fmt=x=>String(Number(x.toFixed(9))).replace('-','−');
const yes=x=>x?'yes':'no';
const weights=['0.2','1/3','0.4','0.5','0.6','0.6874','0.69','0.69505','0.6951','0.7','0.75','1'];
let cases=0,rows=0;
assert.deepEqual(mathLab.controls.map(x=>x.options.map(y=>y.value)),[weights,['2','3','6','10']]);
for(const w of weights)for(const n of [2,3,6,10]){
  const p=w==='1/3'?1/3:Number(w),L=bound(families[n]),spin=2*Math.sqrt(2)*p;
  assert.equal(families[n].length,n);
  const st=p<=1/3?'Separable: no entanglement.':p<=1/2?'Entangled, but not steerable with projective measurements (a local hidden state model exists). No Bell violation either.':p<=0.6874?'Steerable, yet a local hidden variable model reproduces every projective-measurement Bell test.':p<=0.69505?'Steerable. The displayed projective Bell bounds do not classify this p.':p<=0.6961?'Steerable. A 2026 preprint reports a Bell violation here; not yet peer reviewed.':'Steerable and Bell nonlocal: a Bell inequality violation with projective measurements is known.';
  const expected=[
    'ρ = p|ψ−⟩⟨ψ−| + (1 − p) I/4, singlet |ψ−⟩ = (|01⟩ − |10⟩)/√2, p = '+fmt(p),
    fmt((1-3*p)/4),yes(p>1/3),fmt(n*p),fmt(L),yes(n*p>L+1e-12),fmt(L/n),
    '0.5',yes(p>1/2),fmt(spin),yes(spin>2+1e-9),
    'local model guaranteed for p ≤ 0.6874; violation for p > 0.69505 from a 2026 preprint (not peer reviewed; its exact search was rerun here); peer-reviewed bound: p above about 0.6961; exact threshold unknown',
    st,'Matrix calculation, no shots, rounded to nine decimal places. Projective measurements only; the Bell cutoffs use the 2023 published local model, the published violation bounds (2023, 2026) and a 2026 preprint violation bound (not peer reviewed), not calculated here.'
  ];
  const actual=runMathLab(mathLab,{p:w,axes:String(n)});
  assert.deepEqual(actual.map(x=>x.value),expected,`${w},${n}`);
  // #489 relabelled this row to the spin-axis CHSH value (no all-binary optimum claimed).
  assert.equal(actual[9].label,'CHSH value with the best nontrivial spin axes',`${w},${n}`);
  cases++;rows+=actual.length;
}
const invalid=[{}, {p:'0.6'}, {axes:'3'}, {p:'0.6',axes:'3',extra:'0'},
  {p:0.6,axes:'3'}, {p:'0.6',axes:3}, {p:'0.3',axes:'3'},
  {p:'NaN',axes:'3'}, {p:'Infinity',axes:'3'}, {p:'0.6',axes:'4'},
  {p:'0.6',axes:''},{p:'0.6',axes:'__proto__'}];
for(const input of invalid)assert.throws(()=>runMathLab(mathLab,input),InputError);
assert.equal(guess.answer,2);
assert.match(guess.choices[guess.answer],/^Steerable, yet a local model/);
console.log(`${cases} settings, ${rows} displayed values checked, ${invalid.length} invalid inputs rejected, Guess key 2.`);
console.log('CHSH row label is the spin-axis label in every setting. Bell-cutoff constants checked as displayed, not re-certified here.');
