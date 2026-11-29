import test from 'node:test';
import assert from 'node:assert/strict';
import {hypercubeLayout} from './walk-graph-layout.ts';

for(const n of [8,16,32])test(`Hypercube ${n}: every edge clears unrelated node disks and stays within the picture`,()=>{
 const {points,radius,edgePath}=hypercubeLayout(n);
 assert.equal(points.length,n);
 assert.equal(new Set(points.map(p=>`${p.x},${p.y}`)).size,n);
 let edges=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const xor=i^j;
  if((xor&(xor-1))!==0)continue;
  edges++;
  const path=edgePath(i,j),coords=path.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
  assert.deepEqual(coords.slice(0,2),[points[i].x,points[i].y]);
  assert.deepEqual(coords.slice(-2),[points[j].x,points[j].y]);
  assert.match(path,/^M .* [LQ] /);
  const [ax,ay]=coords, [bx,by]=coords.slice(-2);
  const [cx,cy]=coords.length===6?coords.slice(2,4):[(ax+bx)/2,(ay+by)/2];
  // Evaluate the rendered quadratic (a straight segment uses its midpoint).
  // At this spacing the maximum travel per sample is below 0.5 SVG units.
  for(let k=0;k<=1000;k++){
   const t=k/1000,u=1-t,x=u*u*ax+2*u*t*cx+t*t*bx,y=u*u*ay+2*u*t*cy+t*t*by;
   assert.ok(x>=1&&x<=339&&y>=1&&y<=259,'edge clipped by viewBox');
   for(let v=0;v<n;v++)if(v!==i&&v!==j){
    // Include the node outline, edge stroke, and sampling margin.
    assert.ok(Math.hypot(x-points[v].x,y-points[v].y)>=radius+4,`edge ${i}–${j} passes through vertex ${v}`);
   }
  }
 }
 assert.equal(edges,n*Math.log2(n)/2);
});
