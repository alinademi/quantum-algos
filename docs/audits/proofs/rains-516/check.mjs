import assert from 'node:assert/strict';
import {mathLab,guess} from '../../../../src/lib/sims/five-qubit-code.ts';
import {defaults,runMathLab,InputError} from '../../../../src/lib/sims/math-lab.ts';
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]], mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],
conj=a=>[a[0],-a[1]], mag=a=>a[0]**2+a[1]**2, scale=(a,x)=>a.map(v=>v*x), z=[0,0],o=[1,0];
const dot=(a,b)=>a.reduce((s,x,i)=>plus(s,mul(conj(x),b[i])),z);
const I=[[o,z],[z,o]], X=[[z,o],[o,z]], Y=[[z,[0,-1]],[[0,1],z]],Z=[[o,z],[z,[-1,0]]], mats={I,X,Y,Z};
function act(v,w){let res=v;for(let q=0;q<w.length;q++){let b=1<<(w.length-1-q),a=mats[w[q]];res=res.map((_,j)=>plus(mul(a[Number(!!(j&b))][0],res[j&~b]),mul(a[Number(!!(j&b))][1],res[j|b])));}return res;}
const G=['XZZXI','IXZZX','XIXZZ','ZXIXZ'], id='IIIII';
const c=(a,b)=>[...a].filter((x,i)=>x!=='I'&&b[i]!=='I'&&x!==b[i]).length%2;
const syn=w=>G.map(g=>c(g,w)).join('');
const wprod=(a,b)=>[...a].map((x,i)=>x==='I'?b[i]:b[i]==='I'?x:x===b[i]?'I':'XYZ'.replace(x,'').replace(b[i],'')).join('');
const stab=new Set(G.reduce((s,g)=>[...s,...s.map(w=>wprod(w,g))],[id]));
const all=Array.from({length:4**5},(_,i)=>Array.from({length:5},(_,j)=>'IXYZ'[(i>>(2*(4-j)))&3]).join(''));
const wt=w=>[...w].filter(x=>x!=='I').length;
const single=new Map(all.filter(w=>wt(w)<=1).map(w=>[syn(w),w]));
assert.equal(single.size,16);
let zero=Array.from({length:32},(_,i)=>i===0?o:z);
for(const g of G){const other=act(zero,g);zero=zero.map((u,i)=>scale(plus(u,other[i]),.5));}
zero=zero.map(u=>scale(u,1/Math.sqrt(dot(zero,zero)[0])));const one=act(zero,'XXXXX');
const h=Math.SQRT1_2, starts={'0':[o,z],'1':[z,o],plus:[[h,0],[h,0]],minus:[[h,0],[-h,0]],'plus-i':[[h,0],[0,h]],biased:[[.6,0],[0,.8]]};
function f(v){const part=([a,b])=>{const re=Math.abs(a)>1e-10?a.toFixed(6):'',im=Math.abs(b)>1e-10?(re&&b>0?'+':'')+b.toFixed(6)+'i':'';return '('+(re+im||'0')+')';};return '≈ '+part(v[0])+'|0⟩ + '+part(v[1])+'|1⟩';}
const wire=w=>[...w].flatMap((x,i)=>x==='I'?[]:[x+' on q'+i]).join(', ')||'none';
const labels=['Starting logical qubit','Error you applied','Check strings, in order','Ideal syndrome (0 = +1, 1 = −1)','Single-qubit error with this syndrome','Correction applied','Left after correction (error times correction)','Decoded logical qubit','Squared fidelity with the starting qubit','Syndromes used by the identity and the 15 single-qubit Paulis','Numerical precision'];
let n=0,two=0,recovered=0;
for(const w of all){const s=syn(w),fix=single.get(s),res=wprod(w,fix);assert.equal(syn(res),'0000');const kind=stab.has(res)?'stabilizer':c(res,'ZZZZZ')?(c(res,'XXXXX')?'Y':'X'):'Z';
  if(wt(w)===2){assert.notEqual(kind,'stabilizer');two++;}
  if(kind==='stabilizer')recovered++;
  const desc=kind==='stabilizer'?'Nothing: the leftover is a stabilizer (harmless up to a global phase)':'Logical '+kind+': the encoded qubit is damaged and no check can see it';
  for(const [start,v] of Object.entries(starts)){
    const enc=zero.map((x,i)=>plus(mul(v[0],x),mul(v[1],one[i]))),damaged=act(act(enc,w),fix),out=[dot(zero,damaged),dot(one,damaged)],fidelity=mag(dot(v,out));
    assert(Math.abs(mag(out[0])+mag(out[1])-1)<1e-12);
    const expected=[f(v),w+' ('+wire(w)+'), weight '+wt(w),G.join(', '),s,fix===id?'None (syndrome 0000)':fix+' ('+wire(fix)+')',fix===id?'None':wire(fix),res+': '+desc,f(out),'≈ '+fidelity.toFixed(6)+' (a logical Pauli can leave a special input unchanged, so also read the line above)','16 of 16','Six decimals shown. The check test uses absolute tolerance 10⁻¹⁰.'];
    assert.deepEqual(runMathLab(mathLab,{start,error:w}),labels.map((label,i)=>({label,value:expected[i]})));n++;
  }
}
assert.equal(two,90);assert.equal(recovered,256);
const d=defaults(mathLab);assert.deepEqual(d,{start:'biased',error:'XIZII'});assert.equal(guess.answer,2);
const invalid=[{}, {start:d.start},{error:d.error},{...d,extra:'1'},{...d,start:'bad'},{...d,start:1},...['','I','IIIIII','IIAII','I I I I I','12345'].map(error=>({...d,error})),{...d,error:5}];
for(const v of invalid)assert.throws(()=>runMathLab(mathLab,v),InputError);
assert.deepEqual(runMathLab(mathLab,{...d,error:' xizii '}),runMathLab(mathLab,d));
console.log(n+' settings / '+n*labels.length+' exact displayed rows; '+invalid.length+' invalids rejected; lowercase/space normalization; 90 weight-two failures; 256 recovered strings; Guess index 2');
