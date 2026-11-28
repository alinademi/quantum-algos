import test from 'node:test';
import assert from 'node:assert/strict';
import {checkLabs,close,value} from './gate-lab-checks.ts';
import {range} from './algorithm-fourier.ts';
import {searchSteps,groverChance,estimateOdds} from './algorithm-search.ts';
import {graph,evolve,vertex} from './algorithm-walks.ts';
import {edgeWalk} from './szegedy-walk.ts';
import {norm2,probs,inner,abs2} from '../quantum.ts';
const {last}=await checkLabs(['grover','amplitude-amplification','quantum-counting','amplitude-estimation','minimum-finding','collision-finding','backtracking','quantum-walks','ctqw','spatial-search','glued-trees','szegedy-walk','element-distinctness','triangle-finding','nand-tree','graph-queries']);
test('Grover reflection dynamics agree with the independent rotation formula for all marked counts',()=>{
 for(const n of [4,8,16])for(let m=0;m<=n;m++)for(let j=0;j<=5;j++){
  const s=searchSteps(n,range(m),j).at(-1)!.state!,p=probs(s).slice(0,m).reduce((a,b)=>a+b,0);close(p,groverChance(m/n,j));
 }
 for(const p of [0,.1,.25,.5,1])close(estimateOdds(p,32).reduce((a,b)=>a+b,0),1);
});
test('two-node continuous walk and complete-graph marked search match analytic solutions',()=>{
 for(const t of [0,.1,.5,1,2,5]){const p=probs(evolve(graph(2,'Path'),vertex(2,0),t));close(p[0],Math.cos(t)**2);close(p[1],Math.sin(t)**2);}
 for(const n of [4,8,12])for(const t of ['0','1','2','4']){const p=last('spatial-search',{graph:'Complete',n:String(n),gamma:'1',time:t}).distribution!.p[0];close(p,1/n+(1-1/n)*Math.sin(+t/Math.sqrt(n))**2);}
});
test('Szegedy walk preserves norm and inner products; Johnson marks contain the duplicate pair',()=>{
 for(const p of [0,.25,.5,.75,1]){const {a,step}=edgeWalk(p);for(const x of a)close(norm2(step(x)),1);close(abs2(inner(step(a[0]),step(a[1]))),0);}
 for(const r of [2,3,4,5,6])close(value(last('element-distinctness',{r:String(r),pattern:'One pair'}),'Marked fraction'),r*(r-1)/(8*7),1e-6);
 assert.equal(value(last('graph-queries',{graph:'Two components'}),'Connected components'),2);
});
