import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export function boundState(state:'upb'|'mixed'):number[][] {
  const pairs=[[[1,0,0],[1,-1,0]],[[1,-1,0],[0,0,1]],[[0,0,1],[0,1,-1]],[[0,1,-1],[1,0,0]],[[1,1,1],[1,1,1]]];
    const vectors=pairs.map(([a,b])=>a.flatMap(x=>b.map(y=>x*y/Math.hypot(...a)/Math.hypot(...b))));
    return Array.from({length:9},(_,i)=>Array.from({length:9},(_,j)=>state==='upb'?((i===j?1:0)-vectors.reduce((s,z)=>s+z[i]*z[j],0))/4:(i===j?1/9:0)));
}
export const mathLab:MathLab={
  controls:[{key:"state",label:"State",initial:"upb",options:[{"value": "upb", "label": "Tiles UPB complement"}, {"value": "mixed", "label": "I/9"}]}],
  run:v=>{
    const upb=v.state==='upb',rho=boundState(v.state as 'upb'|'mixed');
    const trace=rho.reduce((s,r,i)=>s+r[i],0),purity=rho.flat().reduce((s,x)=>s+x*x,0);
    let gap=0;for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++)gap=Math.max(gap,Math.abs(rho[3*a+b][3*c+d]-rho[3*a+d][3*c+b]));
    return [row('State',upb?'(I−P)/4, P = Tiles UPB projector':'I/9'),row('Trace',fmt(trace)),row('Purity',fmt(purity)),row('Max partial transpose entry change',fmt(gap)),row('PPT?',gap<1e-12?'Yes (unchanged density operator)':'Not established'),row('Entangled?',upb?'Yes (UPB range theorem)':'No (product basis mixture)'),row('Distillable Bell pair rate','0'),row('Precision','Rounded to nine decimals; entry comparison tolerance 10⁻¹².')];
  },
};
const choices=["No", "Yes"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Does the UPB complement have a negative partial transpose?",choices,answer:starting.find(r=>r.label==='PPT?')!.value.startsWith('Yes')?0:1,
  why:"The real product projectors stay fixed under the partial transpose. Their complement is positive, yet entangled by the UPB theorem.",
});
