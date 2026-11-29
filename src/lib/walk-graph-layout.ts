// Drawing geometry only: the simulator supplies the graph and probabilities.
export function hypercubeLayout(n:number){
 const columns=n===32?8:4,dx=290/(columns-1),dy=182/(n/columns-1);
 const points=Array.from({length:n},(_,i)=>({x:25+dx*(i%columns),y:39+dy*Math.floor(i/columns)}));
 return {points,radius:10,edgePath(i:number,j:number){
  const a=points[i],b=points[j];
  // Adjacent grid cells need no detour. Longer cube edges bow around
  // intervening vertices; different horizontal spans use separate arcs.
  const x=(a.x+b.x)/2,y=(a.y+b.y)/2;
  if(a.y===b.y&&Math.abs(a.x-b.x)>dx*1.5)
   return `M ${a.x} ${a.y} Q ${x} ${y+(Math.abs(a.x-b.x)>dx*3?60:40)} ${b.x} ${b.y}`;
  if(a.x===b.x&&Math.abs(a.y-b.y)>dy*1.5)
   return `M ${a.x} ${a.y} Q ${x+40} ${y} ${b.x} ${b.y}`;
  return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
 }};
}
