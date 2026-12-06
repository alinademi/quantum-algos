import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
// Run from repository root. Optional root points at the separately published #495 tree.
const root=process.env.QCE_CHECK_ROOT||process.cwd();
const {mathLab,guess}=await import(pathToFileURL(resolve(root,'src/lib/sims/self-testing.ts')));
const {runMathLab,defaults,InputError}=await import(pathToFileURL(resolve(root,'src/lib/sims/math-lab.ts')));
const ids=['textbook','singlet','junk','partial','product'];
assert.deepEqual(mathLab.controls.map(c=>c.key),['device']);
assert.deepEqual(mathLab.controls[0].options.map(o=>o.value),ids);
const r=1/Math.sqrt(2), k=Math.sqrt(3)/2, q=2/Math.sqrt(7), z=k*q;
const c=Math.sqrt(3)/2,b=1/2;
const residual=Math.hypot(2*q*c+2*z*b-2*Math.sqrt(2)*c,2*q*b+2*z*c-2*Math.sqrt(2)*b);
const fmt=x=>String(Number(x.toFixed(9))).replace('-','−');
const ideal=[r,r,r,-r].map(E=>[0,1,1,0].map(t=>(1+(t?-1:1)*E)/4));
const texts=[
 'Pair |Φ+⟩ = (|00⟩ + |11⟩)/√2. Alice: Z and X. Bob: (Z + X)/√2 and (Z − X)/√2.',
 'Pair |ψ−⟩ = (|01⟩ − |10⟩)/√2, a different state vector. Alice: Z and X. Bob: −(Z + X)/√2 and −(Z − X)/√2.',
 "Pair |Φ+⟩ on qubits 0 and 1, plus |+⟩ on Alice's extra qubit and |1⟩ on Bob's extra qubit. Same measurements as the textbook device.",
 'Pair cos 30°|00⟩ + sin 30°|11⟩. Alice: Z and X. Bob: the two dials that score best for this state.',
 'Pair |00⟩, a product state. Everyone always measures Z.'
];
let wrongVerdicts=0;
for(const [i,device] of ids.entries()){
 const E=i<3?[r,r,r,-r]:i===3?[q,q,k*z,-k*z]:[1,1,1,1];
 const A=i<3?[0,0]:i===3?[.5,0]:[1,1];
 const B=i<3?[0,0]:i===3?[q/2,q/2]:[1,1];
 const tables=E.map((e,j)=>[0,1,2,3].map(ab=>(1+(-1)**(ab>>1)*A[j>>1]+(-1)**(ab%2)*B[j%2]+(-1)**((ab>>1)+(ab%2))*e)/4));
 const diff=Math.max(...tables.flatMap((t,j)=>t.map((v,k)=>Math.abs(v-ideal[j][k]))));
 const actual=Object.fromEntries(runMathLab(mathLab,{device}).map(x=>[x.label,x.value]));
 const expected={
  'Device':texts[i], 'Qubits in the device':i===2?'4':'2',
  'CHSH value S':fmt(E[0]+E[1]+E[2]-E[3]),
  'Local bound 2, Tsirelson bound 2√2':'2 and '+fmt(2*Math.sqrt(2)),
  'Same 16 probabilities as the textbook device?':(i<3?'yes':'no')+' (largest difference '+fmt(diff)+')',
  "Overlap |⟨Φ+|pair⟩|² of the pair's state vector with Φ+":fmt([1,0,1,(1+k)/2,.5][i]),
  '‖(A0A1 + A1A0)ψ‖ for Alice (0 means her two measurements anticommute on the state)':i===4?'2':'0',
  '‖(B0B1 + B1B0)ψ‖ for Bob':fmt(i===3?2/7:i===4?2:0),
  '‖(CHSH operator − 2√2)ψ‖ (0 means ψ is at the bound)':fmt(i===3?residual:i===4?2*Math.sqrt(2)-2:0),
  'Precision':'Exact matrix calculation of ideal devices, no shots, rounded to nine decimal places. The isometry itself and robustness to noise are not computed here.',
 };
 for(const [j,t] of tables.entries()){
  assert.ok(t.every(v=>v>=-1e-14));
  assert.ok(Math.abs(t.reduce((u,v)=>u+v,0)-1)<1e-14);
  expected['p(a,b | x='+(j>>1)+', y='+(j%2)+') for ab = 00, 01, 10, 11']=t.map(fmt).join(', ');
 }
 assert.equal(Object.keys(actual).length,15);
 for(const [key,value] of Object.entries(expected)) assert.equal(actual[key],value,device+' '+key);
 const verdict=actual['What the CHSH value says'];
 if(i<3){
  assert.match(verdict,/^S = 2√2/);assert.match(verdict,/local isometries/);
  if(verdict.includes('free inputs, i.i.d. rounds')) wrongVerdicts++;
  if(process.env.QCE_CHECK_ROOT) assert.match(verdict,/No i.i.d. rounds are required/);
 } else if(i===3) assert.match(verdict,/above 2 but below 2√2/);
 else assert.match(verdict,/at most 2/);
 if(process.env.QCE_CHECK_ROOT) {
  assert.ok(!verdict.includes('free inputs, i.i.d. rounds'));
  if(i===3) assert.match(verdict,/above 2 but below 2√2/);
  if(i===4) assert.match(verdict,/score alone cannot certify entanglement/);
 }
}
for(const input of [{},{device:'invalid'},{device:'textbook',extra:'0'},{device:''},{device:1}])
 assert.throws(()=>runMathLab(mathLab,input),InputError);
assert.deepEqual(defaults(mathLab),{device:'textbook'});
assert.match(guess.choices[guess.answer],/^One maximally entangled qubit pair, but only up to local isometries/);
console.log('Five settings, 80 probabilities, 70 displayed non-verdict row comparisons (including grouped probability rows), five verdict checks, 5 invalids, Guess index 1.');
console.log('Exact-score i.i.d. verdict defects:',wrongVerdicts,'(known separate #495; fixed candidate requires zero).');
