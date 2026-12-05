// Independent finite-menu oracle. Run from repository root with Node and NumPy.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {runMathLab,defaults,InputError} from '../../src/lib/sims/math-lab.ts';
const S=xs=>xs.reduce((s,x)=>x>0?s-x*Math.log2(x):s,0),H=t=>S([t,1-t]);
const expectedGuess={'holevo-bound':'No','random-access-codes':'Yes',schumacher:'No','classical-capacity':'3/4 bit/use','quantum-capacity':'1/2 qubit/use','ea-capacity':'About 0.21 bit per use: more than double','private-capacity':'1/2 bit/use',superactivation:'A small positive rate','entanglement-measures':'No','entanglement-distillation':'Yes'};
const sup=JSON.parse(execFileSync('python',['docs/audits/batch-16-superactivation.py'],{encoding:'utf8'}));
const eps=5.1e-10;
let total=0,failures=[];
for(const [id,key] of Object.entries(expectedGuess)){
  const {mathLab:m,guess}=await import('../../src/lib/sims/'+id+'.ts');
  assert.equal(guess.choices[guess.answer],key);let sets=[{}];
  for(const c of m.controls){sets=sets.flatMap(v=>c.options.map(o=>({...v,[c.key]:o.value})));assert.throws(()=>runMathLab(m,{...defaults(m),[c.key]:'invalid'}),InputError);let missing=defaults(m);delete missing[c.key];assert.throws(()=>runMathLab(m,missing),InputError);}
  assert.throws(()=>runMathLab(m,{...defaults(m),extra:'1'}),InputError);
  let count=0;
  for(const v of sets){
    const rows=runMathLab(m,v),r=Object.fromEntries(rows.map(x=>[x.label,x.value]));assert.equal(Object.keys(r).length,rows.length);
    const n=(l,x,t=eps)=>{assert.ok(l in r,l);assert.ok(Math.abs(parseFloat(r[l].replace(/^≈ /,''))-x)<=t,id+' '+JSON.stringify(v)+' '+l+': '+r[l]+' vs '+x);count++};
    const eq=(l,x)=>{assert.equal(r[l],x,id+' '+l);count++};
    const str=(l,pattern)=>{assert.match(r[l],pattern,id+' '+l);count++};
    try{
    if(id==='holevo-bound'){
      let t=+v.angle*Math.PI/180, overlap=Math.cos(t), det=Math.sin(t)**2/4, lam=(1+Math.sqrt(Math.max(0,1-4*det)))/2,p=(1+Math.sqrt(Math.max(0,1-overlap**2)))/2;
      str('Input ensemble',/Equally likely/);n('Holevo χ',H(lam));n('Helstrom correct guess probability',p);n('Helstrom mutual information',1-H(p));n('Unassisted single-qubit upper bound',1);assert.ok(1-H(p)<=H(lam)+eps);
    }else if(id==='random-access-codes'){
      let [a,b]=v.ab.split('').map(Number),theta=(b?3:1)*Math.PI/8,u=Math.cos(theta),w=(a?-1:1)*Math.sin(theta),p0=v.ask==='a'?(u+w)**2/2:u*u,bit=v.ask==='a'?a:b;
      let bloch=r['Encoded Bloch vector (x,y,z)'].split(', ').map(Number);[2*u*w,0,u*u-w*w].forEach((x,i)=>assert.ok(Math.abs(x-bloch[i])<eps));count++;
      eq('Measurement basis',v.ask==='a'?'X':'Z');n('Probability of guessed bit 0',p0);n('Quantum correct probability',bit?1-p0:p0);n('Classical correct probability (stores a)',v.ask==='a'?1:0.5);n(Object.keys(r).find(x=>x.startsWith('Optimal classical') || x.startsWith('Optimal unassisted classical')),0.75);
    }else if(id==='schumacher'){
      let p=+v.p,b=+v.n,dim=0,mass=0,counts=new Set();
      for(let j=0;j<2**b;j++){let k=j.toString(2).split('1').length-1;if(Math.abs(100*k-100*b*p)<=15*b){dim++;mass+=p**k*(1-p)**(b-k);counts.add(k)}}
      str('Source',/independent qubits/);eq('Retained counts of symbol 1',[...counts].sort((a,b)=>a-b).join(', '));n('Full space dimension',2**b);n('Typical subspace dimension',dim);n('Retained probability mass',mass);n('Qubits for this frequency-window subspace',Math.ceil(Math.log2(dim)));n('Asymptotic entropy rate',H(p));if(p===0||p===1)str('Pure source',/Needs 0 qubits optimally/);
    }else if(id==='classical-capacity'){
      let e=+v.e,mi=S([(1-e)/2,(1-e)/2,e])-S([1-e,e]);str('Channel',/flag is distinct/);str('Input ensemble',/equal odds/);n('Survival probability',1-e);n('Input entropy (bits)',1);n('Conditional message entropy (bits)',1-mi);n('Mutual information (bits/use)',mi);n('Classical capacity (bits/use)',mi);
    }else if(id==='quantum-capacity'){
      let e=+v.e,p=+v.p,sb=S([(1-e)*p,(1-e)*(1-p),e]),se=S([e*p,e*(1-p),1-e]),ic=sb-se;str('Input',/Diagonal qubit/);n('Receiver entropy (bits)',sb);n('Environment entropy (bits)',se);n('Coherent information (bits)',ic);n('Quantum capacity (qubits/use)',Math.max(0,1-2*e));n('Classical capacity (bits/use)',1-e);
    }else if(id==='ea-capacity'){
      let p=+v.p,q=+v.q,t=1-4*p/3,d=Math.sqrt((1+t)**2*(2*q-1)**2/16+t*t*q*(1-q)),ev=[(1-t)*q/2,(1-t)*(1-q)/2,(1+t)/4+d,(1+t)/4-d],sa=H(q),sb=H((1-t)/2+t*q),sab=S(ev),ce=2-S([1-p,p/3,p/3,p/3]),c=1-H((1-t)/2),ic=sb-sab;
      str('Channel',/Qubit depolarizing/);str('Input',/purified by a reference qubit/);n('Input entropy S(A) (bits)',sa);n('Output entropy S(B) (bits)',sb);n('Joint entropy S(AB), reference and output (bits)',sab);n('Mutual information I(A:B) for this input (bits per use)',sa+ic);
      if(p===.75)eq('Entanglement-assisted capacity C_E: best input population','any (every input gives 0)');else n('Entanglement-assisted capacity C_E: best input population',.5,1e-5);
      n('Entanglement-assisted capacity C_E (bits per use)',ce);n('Classical capacity C, no shared entanglement (bits per use)',c);if(c<1e-12)eq('Ratio C_E / C','undefined (C = 0)');else n('Ratio C_E / C',ce/c,2e-9);n('Coherent information S(B) − S(AB) for this input (bits)',ic);n('Coherent information at the maximally mixed input (bits)',ce-1);n('Achievable quantum rate lower bound (qubits per use)',Math.max(0,ce-1));str('Quantum capacity Q of this channel',p===0?/1 qubit\/use \(exact\)/:p>=.25?/0 qubits\/use/:/not known exactly/);
    }else if(id==='private-capacity'){
      let e=+v.e;str('Encoding',/Equiprobable orthogonal bits/);n('I(X:B)',1-e);n('I(X:E)',e);n('Private information difference',1-2*e);n('Unassisted private capacity',Math.max(0,1-2*e));n('Unassisted quantum capacity',Math.max(0,1-2*e));n('Unassisted classical capacity',1-e);n('Erasure two-way key capacity (1−e)',1-e);
    }else if(id==='superactivation'){
      let [a,b,ic]=sup[v.use], [ib,ie]=sup.private;str('Used',v.use==='both'?/special input/:/alone/);n('Output entropy S(output) (bits)',a);n('Environment entropy S(environment) (bits)',b);n('Coherent information S(output) − S(environment), one use (bits)',ic);str('Reading',ic>0?/Above 0/:/Not above 0/);n('N_H Choi state: smallest eigenvalue of the partial transpose',Math.min(...sup.ppt));n('N_H key-bit ensemble: I(X;B) (bits)',ib);n('N_H key-bit ensemble: I(X;E) (bits)',ie);n('Private information I(X;B) − I(X;E) (bits)',ib-ie);n('Half of that, the joint coherent information by the theorem of Smith and Yard (bits)',(ib-ie)/2);n('Closed form 1 − h2(q), q = √2/(1+√2) (bits)',1-H(2-Math.SQRT2));
    }else if(id==='entanglement-measures'){
      let p=v.p==='third'?1/3:+v.p, pure=v.family==='pure'||p===1, local=v.family==='pure'?H(p):1, f=(1+3*p)/4, neg=v.family==='pure'?Math.sqrt(p*(1-p)):Math.max(0,f-.5),c=2*neg, ef=H((1+Math.sqrt(Math.max(0,1-c*c)))/2),t=5.1e-7;
      str('State',v.family==='pure'?/√p/:/I\/4/);n('Entropy of either reduced state',local,t);eq('Entangled?',neg>0?'Yes':'No');if(pure)n('Entropy of entanglement (pure state only)',local,t);else eq('Entropy of entanglement (pure state only)','Not a pure state.');
      n('Concurrence',c,t);n('Negativity (not logarithmic)',neg,t);n('Entanglement of formation',ef,t);for(let l of ['Distillable entanglement','Squashed entanglement'])if(pure||!neg)n(l,pure?local:0,t);else eq(l,'Positive, exact value not computed');
    }else{
      let f=+v.f,w=[f,(1-f)/3,(1-f)/3,(1-f)/3],pass=0,good=0;
      for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i%2)===(j%2)){pass+=w[i]*w[j];if(i===j&&i%2===0)good+=w[i]*w[j]}
      str('Input pairs',/Two independent/);n('Pass probability',pass);n('Kept Bell fidelity',good/pass);n('Expected kept pairs per input pair',pass/2);eq('Fidelity improves?',f>.5&&f<1?'Yes':'No');
    }
    str('Precision',/round|Rounded|Entropy|Eigenvalues/i);
    assert.equal(count>0,true);
    }catch(e){failures.push(String(e))}
    total++;
  }
  console.log(id,sets.length,'settings',count,'row checks; Guess + invalid/missing/extra settings checked');
}
console.log('TOTAL',total,'settings, failures',failures);
if(failures.length)process.exitCode=1;
