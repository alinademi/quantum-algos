// node docs/audits/batch-17-check.mjs from the audited revision
import assert from 'node:assert/strict';
import {runMathLab,defaults} from '../../src/lib/sims/math-lab.ts';
const ids=['bound-entanglement','tsirelson','steering','self-testing','discord','resource-theories','coherence-resource','magic','quantum-thermo','process-tomography'];
const guessKeys=[0,1,2,1,0,0,0,0,0,0];
const H=p=>[p,1-p].reduce((s,x)=>s-(x>0?x*Math.log2(x):0),0);
const eq=(x,y)=>assert.equal(x,y);
const num=(x,y,tol=5.1e-10)=>assert.ok(Math.abs(Number(String(x).replace('−','-'))-y)<=tol, x+' vs '+y);
const vec=(x,y)=>{const a=x.split(', ');eq(a.length,y.length);a.forEach((v,i)=>num(v,y[i]));};
function* menu(cs,v={}){if(!cs.length){yield v;return;}const [c,...rest]=cs;for(const o of c.options)yield* menu(rest,{...v,[c.key]:o.value});}
const rt=Math.sqrt, s2=rt(2), phi=(1+rt(5))/2;
const ch=(x)=>x?'yes':'no';
const hY=(x)=>x?'Yes':'No';
let total=0,bad=0;
const ideal=[1,1,1,-1].flatMap(c=>[1,-1,-1,1].map(z=>(1+z*c/s2)/4));
for(const [i,id] of ids.entries()){
 const m=await import('../../src/lib/sims/'+id+'.ts');const l=m.mathLab;let n=0,errors=0;
 eq(m.guess.answer,guessKeys[i]);
 const start=defaults(l);
 for(const c of l.controls){for(const v of [{...start,[c.key]:'invalid'},{...start,[c.key]:null},Object.fromEntries(Object.entries(start).filter(([k])=>k!==c.key))]){assert.throws(()=>runMathLab(l,v));errors++;}}
 assert.throws(()=>runMathLab(l,{...start,extra:'x'}));errors++;
 for(const v of menu(l.controls)){n++;const rows=runMathLab(l,v),r=Object.fromEntries(rows.map(x=>[x.label,x.value]));eq(Object.keys(r).length,rows.length);
 const N=(k,y,t)=>num(r[k],y,t), V=(k,y)=>vec(r[k],y), E=(k,y)=>eq(r[k],y);
 if(id==='bound-entanglement'){const u=v.state==='upb';N('Trace',1);N('Purity',u?1/4:1/9);N('Max partial transpose entry change',0);assert.match(r['PPT?'],/^Yes/);assert.match(r['Entangled?'],u?/^Yes/:/^No/);N('Distillable Bell pair rate',0);}
 if(id==='tsirelson'){const d=+v.delta*Math.PI/180, p=v.v==='invsqrt2'?1/s2:+v.v,S=2*p*(Math.cos(d)+Math.sin(d)),best=2*(Math.cos(d)+Math.sin(d));N('CHSH value S for this pair',S);N('Chance to win the CHSH game, 1/2 + S/8',.5+S/8);E('Above the local bound 2?',ch(S>2+1e-9));N('Largest S any state can give with these four dials (largest eigenvalue of the CHSH operator)',best);N("Size of Alice's commutator ‖[A0, A1]‖",2*Math.sin(2*d));N("Size of Bob's commutator ‖[B0, B1]‖",2);N('Square root of 4 + ‖[A0, A1]‖ × ‖[B0, B1]‖',best);N('Tsirelson bound 2√2',2*s2);N('PR box (not a quantum state): CHSH value S',4);V('PR box: chance Alice answers 0, for each question pair (x, y) = 00, 01, 10, 11',[.5,.5,.5,.5]);E("Alice's dials (degrees)",'0 and '+v.delta);E("Bob's dials, best for hers (degrees)",(+v.delta/2)+' and '+(+v.delta/2-45).toString().replace('-','−'));}
 if(id==='steering'){const p=v.p==='1/3'?1/3:+v.p,a=+v.axes,L={2:s2,3:rt(3),6:1+rt(5),10:3+rt(5)}[a];N('Smallest eigenvalue of the partial transpose, (1 − 3p)/4',(1-3*p)/4);E('Entangled? (PPT test, exact for two qubits)',ch(p>1/3));N('Linear steering test with '+a+' axes: quantum value of the sum',a*p);N("Largest value if Bob's qubit has a local hidden state",L);E('This test shows steering?',ch(a*p>L+1e-12));N('This test shows steering when p is above',L/a);N('All projective measurements: steerable exactly when p is above (Wiseman, Jones, Doherty 2007, published)',.5);E('Steerable with all projective measurements?',ch(p>.5));N('CHSH value with the best settings (no settings do better for this state)',2*s2*p);E('CHSH above the local bound 2?',ch(p>1/s2));}
 if(id==='self-testing'){let probs=[],S=0,ov=0,A=0,B=0,res=0;const d=v.device;
 if(['textbook','singlet','junk'].includes(d)){probs=ideal;S=2*s2;ov=d==='singlet'?0:1;}else if(d==='product'){probs=Array.from({length:4},()=>[1,0,0,0]).flat();S=2;A=B=2;ov=.5;res=2*s2-2;}else{const c=rt(3)/2,z=.5,co=2/rt(7),si=rt(3)/rt(7);for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){const u=(-1)**a,w=(-1)**b,ma=x===0?.5:0,mb=.5*co,corr=x===0?co:(-1)**y*si*rt(3)/2;probs.push((1+u*ma+w*mb+u*w*corr)/4);}S=rt(7);ov=(c+z)**2/2;B=2*(co*co-si*si);const k=2*co-2*s2;res=Math.hypot(k*c+2*si*z,k*z+2*si*c);}
 for(let x=0;x<2;x++)for(let y=0;y<2;y++)V('p(a,b | x='+x+', y='+y+') for ab = 00, 01, 10, 11',probs.slice(8*x+4*y,8*x+4*y+4));N('CHSH value S',S);N("Overlap |⟨Φ+|pair⟩|² of the pair's state vector with Φ+",ov);N('‖(A0A1 + A1A0)ψ‖ for Alice (0 means her two measurements anticommute on the state)',A);N('‖(B0B1 + B1B0)ψ‖ for Bob',B);N('‖(CHSH operator − 2√2)ψ‖ (0 means ψ is at the bound)',res);N('Qubits in the device',d==='junk'?4:2);const diff=Math.max(...probs.map((p,j)=>Math.abs(p-ideal[j])));assert.match(r['Same 16 probabilities as the textbook device?'],diff<1e-9?/^yes/:/^no/);num(r['Same 16 probabilities as the textbook device?'].match(/difference ([\d.]+)/)[1],diff);}
 if(id==='discord'){const a=+v.angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a),p=v.basis==='Z'?[.5,0,c*c/2,s*s/2]:[.25,.25,(c+s)**2/4,(c-s)**2/4],mi=p.reduce((t,x,k)=>t+(x>0?x*Math.log2(x/(.5*(p[k%2]+p[k%2+2]))):0),0),I=H((1+c)/2);N('Total mutual information',I);N('Classical information from chosen measurement',mi);N('Fixed-measurement gap (upper bound on discord)',I-mi);E('Discord on B positive?',hY(+v.angle>0&&+v.angle<90));E('Entangled?','No');}
 if(id==='resource-theories'){const p=+v.p,q=+v.q;N('Source entropy of entanglement',H(p));N('Target entropy of entanglement',H(q));E('Deterministic conversion by LOCC?',hY(p<=q));E('Reverse deterministic conversion?',hY(q<=p));}
 if(id==='coherence-resource'){const r0=+v.r,e=+v.e,a=r0/2,b=a*(1-e)-a*e;N('Before l1 coherence',2*a);N('After l1 coherence',2*b);N('Before relative entropy coherence',1-H(.5+a));N('After relative entropy coherence',1-H(.5+b));N('After off-diagonal magnitude',b);}
 if(id==='magic'){const p=+v.r,x=p*Math.cos(Math.PI/4),y=p*Math.sin(Math.PI/4);V('Bloch vector',[x,y,0]);N('Octahedron sum',x+y);E('Free stabilizer mixture?',hY(x+y<=1));E('Outside free hull?',hY(x+y>1));N('Boundary T fraction',1/s2);}
 if(id==='quantum-thermo'){const T=+v.T,p=+v.p,n=+v.n,scale=1.380649e-23*T*Math.log(2);N('Initial entropy (bits)',n*H(p));N('Heat lower bound (J)',scale*n*H(p),Math.max(1e-40,scale*n*H(p)*5.1e-10));N('Fair one-bit scale kBT ln 2 (J)',scale,scale*5.1e-10);}
 if(id==='process-tomography'){const p=+v.p,w=+v.vis,z=w*(1-p)-w*p;[[0,0,z],[0,0,-z],[w,0,0],[0,z,0]].forEach((q,j)=>V('Ideal-model probe '+(j+1)+' output (X,Y,Z)',q));V('Translation',[0,0,0]);V('Column X',[w,0,0]);V('Column Y',[0,z,0]);V('Column Z',[0,0,z]);}
 assert.ok(rows.every(x=>x.value&& !/NaN|Infinity/.test(x.value)));
 }total+=n;bad+=errors;console.log(id,n,'settings;',errors,'rejected invalid inputs; Guess key',m.guess.answer);
}
console.log('TOTAL',total,'settings',bad,'invalid inputs, 10 Guess keys');
