import { P } from '../quantum.ts';
import { choice, ket, gate, op, deg, angles, sequence, apply, probability, row, type Lab } from './gate-lab.ts';
export const lab: Lab = {
  controls:[choice('start','Start state',['+','−','+i','0','1','−i']),choice('gate','Phase gate',['Z','S','T','P']),choice('phi','Angle for P (degrees)',angles,v=>v.gate==='P')],
  run:v=>{
    const start=ket(v.start),phase=v.gate==='P'?op('P('+v.phi+'°)',P(deg(v.phi)),0):gate(v.gate),h=gate('H');
    const baseline=probability(apply(start,h),0),after=probability(apply(apply(start,phase),h),0);
    const note=v.gate==='P'&&+v.phi%360===0?'P('+v.phi+'°) does nothing.':
      v.start==='0'||v.start==='1'?'On a basis input any phase is global; H gives 50/50 for every phase.':
      Math.abs(after-baseline)<1e-12?'The relative phase changed between |+i⟩ and |−i⟩, but H alone cannot distinguish them. S† then H would, followed by measurement.':
      'H converts relative phase into different standard-basis odds.';
    const steps=sequence(start,[phase,h],note),last=steps.at(-1)!;
    last.rows=[...(last.rows??[]),row('P(1) after H alone',baseline),row('P(1) after phase then H',after)];
    return steps;
  }
};
