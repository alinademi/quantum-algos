// Independent audit oracle, not a replacement for analytic proofs. Node 24.
import assert from 'node:assert/strict';
import {runMathLab,defaults,InputError} from '../../src/lib/sims/math-lab.ts';
const M = {}; let total=0;
for(const id of ['noise-sources','qubit-control','readout','connectivity','neutral-atoms','photonic','annealing','nisq','error-mitigation','classical-codes']) M[id]=await import('../../src/lib/sims/'+id+'.ts');
const near=(a,b,abs=1e-9,rel=0)=>assert.ok(Math.abs(a-b)<=abs+rel*Math.abs(b), `${a} != ${b}`);
const rpt=(id,n)=>{total+=n;console.log(id,n,'independent valid settings; Guess',M[id].guess.answer)};
const rows=(id,v)=>runMathLab(M[id].mathLab,Object.fromEntries(Object.entries(v).map(([k,x])=>[k,String(x)]))).map(r=>r.value);
const num=s=>Number(s.replace('≈ ','').replace('%',''));
const frac=s=>{const [a,b='1']=s.split('/').map(BigInt);return [a,BigInt(b)]};
const rat=(s,a,b)=>{const [p,q]=frac(s);assert.equal(p*b,q*a)};
function simpson(f,a,b,n=20000){let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+(b-a)*i/n);return s*(b-a)/(3*n)}
let n=0;
for(const t of [.01,.1,1,10,100])for(const s of [.5,1,2,10]){
 const R=2*s*s*simpson(u=>(1-u)*Math.exp(-u/t),0,1);
 const E=2*s*s*(simpson(u=>(1-3*u)*Math.exp(-u/t),0,.5)+simpson(u=>(u-1)*Math.exp(-u/t),.5,1));
 const expected=[R,E,Math.exp(-R/2),Math.exp(-E/2),(1+Math.exp(-R/2))/2,(1+Math.exp(-E/2))/2,E/R];
 const rr=rows('noise-sources',{tau:t,sigma:s});expected.forEach((x,i)=>near(num(rr[i+1]),x,1e-9,1e-8)); n++;
}rpt('noise-sources',n);
const add=([a,b],[c,d])=>[a+c,b+d],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],sq=([a,b])=>a*a+b*b;
n=0;
for(const [shape,amps] of Object.entries({flat:[1,1],rising:[.5,1.5],falling:[1.5,.5]}))for(const length of [0,.25,.5,1,1.5,2])for(const phase of [0,90,180,270])for(const detuning of [-1,0,.5,1]){
 let a=[1,0],b=[0,0];const phi=phase*Math.PI/180;
 for(const A of amps){const r=Math.hypot(A,detuning),q=Math.PI*length*r/4,c=Math.cos(q),k=Math.sin(q)/r;
 [a,b]=[add(mul([c,-k*detuning],a),mul([-k*A*Math.sin(phi),-k*A*Math.cos(phi)],b)),add(mul([k*A*Math.sin(phi),-k*A*Math.cos(phi)],a),mul([c,k*detuning],b))];}
 const z=mul([a[0],-a[1]],b),rr=rows('qubit-control',{shape,length,phase,detuning});
 [Math.PI*length,2*z[0],2*z[1],sq(a)-sq(b),sq(a),sq(b)].forEach((v,i)=>near(num(rr[i+1]),v));n++;
}rpt('qubit-control',n);
// Gauss-Legendre independent quadrature over the scaled normal tail and decay time.
function gauss(n){const w=[];for(let i=1;i<=n;i++){let x=Math.cos(Math.PI*(i-.25)/(n+.5)),p,dp;for(let k=0;k<12;k++){let a=1,b=x;for(let j=2;j<=n;j++)[a,b]=[b,((2*j-1)*x*b-(j-1)*a)/j];p=b;dp=n*(x*b-a)/(x*x-1);x-=p/dp;}w.push([x,2/((1-x*x)*dp*dp)]);}return w}
const nodes=gauss(96),quad=(f,a,b)=>nodes.reduce((s,[x,w])=>s+w*f((a+b+(b-a)*x)/2),0)*(b-a)/2;
const Q=x=>x<0?1-Q(-x):Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)*quad(t=>Math.exp(-x*t-t*t/2),0,12);
n=0;
for(const time of [.002,.005,.01,.02,.05,.1,.3])for(const signal of [30,60,120]){
 const D=signal*Math.sqrt(time),q=Q(D/2),b=Math.exp(-time)*q+quad(u=>Math.exp(-u)*Q(D*(u/time-.5)),0,time);
 const rr=rows('readout',{time,signal});
 near(num(rr[1]),D,0,5.1e-5);
 [q,b,2*q,b-q,1-q-b,1-(q+b)/2,1-Math.exp(-time)].forEach((v,i)=>near(num(rr[i+2])/100,v,0,5.1e-4));n++;
}rpt('readout',n);
n=0;
for(const layout of ['grid','heavy-hex','all'])for(let start=0;start<12;start++)for(let end=0;end<12;end++){
 if(start===end){assert.throws(()=>rows('connectivity',{layout,start,end}),InputError);continue}
 const dist=(a,b)=>layout==='grid'?Math.abs(a%4-b%4)+Math.abs((a/4|0)-(b/4|0)):layout==='heavy-hex'?Math.min(Math.abs(a-b),12-Math.abs(a-b)):1;
 const d=dist(start,end),rr=rows('connectivity',{layout,start,end}),path=rr[0].split(' → ').map(x=>+x.slice(1));
 assert.equal(path[0],start);assert.equal(path.at(-1),end);assert.equal(new Set(path).size,d+1);path.slice(1).forEach((x,i)=>assert.equal(dist(x,path[i]),1));
 assert.deepEqual(rr.slice(1).map(Number),[d,d-1,2*(d-1),6*(d-1)+1]);n++;
}rpt('connectivity',n);
n=0;
for(const first of ['ground','rydberg'])for(const distance of ['1/4','1/2','1','2','4']){
 const [a,b=1n]=distance.split('/').map(BigInt),u=first==='ground'?0n:b**6n,v=a**6n;
 const rr=rows('neutral-atoms',{first,distance});rat(rr[1],u,v);rat(rr[2],v*v,v*v+u*u);rat(rr[3],u*u,v*v+u*u);n++;
}rpt('neutral-atoms',n);
n=0;
for(const phase of [0,60,90,120,180,270,360])for(const transmission of [0,50,75,90,100])for(const count of [0,1,2,4,8]){
 const c=BigInt(Math.round(4*Math.cos(phase*Math.PI/360)**2));let s=1n,t=1n;for(let i=0;i<count;i++){s*=BigInt(transmission);t*=100n}
 const rr=rows('photonic',{phase,transmission,count});rat(rr[1],s,t);rat(rr[2],s*c,4n*t);rat(rr[3],s*(4n-c),4n*t);rat(rr[4],t-s,t);
 if(s)rat(rr[5],c,4n);else assert.match(rr[5],/Not defined/);n++;
}rpt('photonic',n);
n=0;
for(let h0=-9;h0<=9;h0++)for(let h1=-9;h1<=9;h1++)for(let J=-9;J<=9;J++){
 const E=[h0+h1+J,h0-h1-J,-h0+h1-J,-h0-h1+J],m=Math.min(...E),rr=rows('annealing',{h0,h1,J});
 assert.deepEqual(rr.slice(0,5).map(Number),[...E,m]);assert.equal(rr[5],['00','01','10','11'].filter((_,i)=>E[i]===m).join(', '));n++;
}rpt('annealing',n);
n=0;
for(const width of [10,50,100,1000])for(const depth of [1,5,10,50])for(const rate of [0,.001,.01,.1,1]){
 const p=(1-rate)**(width*depth),r=M.nisq.faultOdds(width,depth,rate),rr=rows('nisq',{width,depth,rate});
 assert.equal(+rr[1],width*depth);near(r.noFault,p,Number.MIN_VALUE,1e-11);near(r.anyFault,1-p,1e-13);if(p===0&&rate!==1)assert.match(rr[2],/precision/i);else near(num(rr[2]),p,Number.MIN_VALUE,1e-9);near(num(rr[3]),1-p,1e-9);n++;
}rpt('nisq',n);
n=0;
for(const layers of [2,10,20,50,100,200])for(const noise of ['0.2','0.5','1','2','10']){
 const l=+noise/100,f=1-l,y=[f**layers,f**(3*layers),f**(5*layers)],w=[15/8,-5/4,3/8],z=y.reduce((s,v,i)=>s+w[i]*v,0),g=(3/f-1)/2,r=M['error-mitigation'].mitigation(layers,noise);
 y.forEach((v,i)=>near(r.noisy[i],v,1e-12));near(r.zne,z,1e-12);near(r.pec,1,1e-12);near(r.gamma,g);near(r.gammaTotal,g**layers,1e-12,1e-12);near(r.overhead,g**(2*layers),1e-12,1e-12);near(r.varianceFactor,334/64);
 const rr=rows('error-mitigation',{layers,noise});[y[0],y[1],y[2],y[0]-1,z,z-1,334/64,g,1].forEach((v,i)=>near(+rr[i+2],v,5.00001e-7));for(const [j,v] of [[11,g**layers],[12,g**(2*layers)]])near(Number(rr[j].replace(' × 10^','e+')),v,0.5001,0.0006);n++;
}rpt('error-mitigation',n);
const bits=(x,k)=>x.toString(2).padStart(k,'0'),hd=(a,b)=>[...a].filter((x,i)=>x!==b[i]).length;
n=0;
for(const [scheme,k] of [['parity',5],['repetition',12],['hamming',7]]){
 // Generate codebook by accepting every word satisfying independent parity checks.
 const code=[];
 for(let i=0;i<2**k;i++){const w=bits(i,k);let d=null;
 if(scheme==='parity'&&[...w].filter(x=>x==='1').length%2===0)d=w.slice(0,4);
 if(scheme==='repetition'&&w.match(/.{3}/g).every(g=>g==='000'||g==='111'))d=[0,3,6,9].map(j=>w[j]).join('');
 if(scheme==='hamming'&&[1,2,4].every(mask=>[...w].filter((b,j)=>b==='1'&&((j+1)&mask)).length%2===0))d=[2,4,5,6].map(j=>w[j]).join('');
 if(d!==null)code.push([w,d]);}
 assert.equal(code.length,16);const dmin=Math.min(...code.flatMap(([w],i)=>code.slice(i+1).map(([v])=>hd(w,v))));
 for(const [sent,message] of code)for(let m=0;m<2**k;m++){const received=bits(parseInt(sent,2)^m,k),flips=[...bits(m,k)].flatMap((x,i)=>x==='1'?[i+1]:[]).join(',')||'0';
 const candidates=code.map(([w,d])=>[hd(w,received),d]).sort((a,b)=>a[0]-b[0]),candidate=scheme==='parity'&&candidates[0][0]>0?null:candidates[0][1];
 const rr=rows('classical-codes',{scheme,message,flips});
 assert.equal(rr[1],sent);assert.equal(rr[2],received);
 let check;
 if(scheme==='parity')check=String([...received].filter(b=>b==='1').length%2);
 if(scheme==='repetition')check=received.match(/.{3}/g).map(g=>String(+(g[0]!==g[1]))+String(+(g[1]!==g[2]))).join(' ');
 if(scheme==='hamming'){const checks=[4,2,1].map(mask=>[...received].filter((b,j)=>b==='1'&&!!((j+1)&mask)).length%2).join('');check=checks+' (position '+parseInt(checks,2)+')'}
 assert.equal(rr[3],check);assert.equal(rr[4],candidate??'Error detected; no unique correction');assert.equal(rr[5],candidate===null?'No candidate':candidate===message?'Yes':'No');assert.deepEqual(rr.slice(6).map(Number),[dmin,dmin-1,Math.floor((dmin-1)/2)]);
 n++;
 }
}rpt('classical-codes',n);
for(const [id,mod] of Object.entries(M)){const d=defaults(mod.mathLab); assert.throws(()=>runMathLab(mod.mathLab,{...d,unknown:'1'}),InputError);for(const c of mod.mathLab.controls){const v={...d};delete v[c.key];assert.throws(()=>runMathLab(mod.mathLab,v),InputError);if(c.options)assert.throws(()=>runMathLab(mod.mathLab,{...d,[c.key]:'bad'}),InputError);} }
for(const message of ['','111','00000','ABCD',' 1100','1100\n']) assert.throws(()=>rows('classical-codes',{scheme:'hamming',message,flips:'0'}),InputError);
for(const flips of ['1,1','0,1','8','-1','1.5','1,',''])assert.throws(()=>rows('classical-codes',{scheme:'hamming',message:'1100',flips}),InputError);
for(const J of ['','10','-10','1.5','x'])assert.throws(()=>rows('annealing',{h0:0,h1:0,J}),InputError);
assert.deepEqual(Object.values(M).map(x=>x.guess.answer),[2,1,1,2,1,1,1,0,2,1]);
console.log('TOTAL',total,'valid settings; 36 equal-site invalid cases; contract and parser rejection checks; 10 Guess answers');
