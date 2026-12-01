import { P, c } from '../quantum.ts';
import { choice, ket, gate, op, deg, angles, sequence, apply, probability, row, type Lab } from './gate-lab.ts';
import { makeGuess } from '../guess.ts';
// The slider includes exact cardinal angles. Express those phase factors without trigonometric dust.
const phaseMatrix = (degrees: string) => {
  const angle = Number(degrees);
  const phi = angle % 90 === 0 ? ((angle % 360) + 360) % 360 : NaN;
  const cardinal = ({ 0: c(1), 90: c(0, 1), 180: c(-1), 270: c(0, -1) } as Record<number, ReturnType<typeof c>>)[phi];
  return cardinal ? [[c(1), c(0)], [c(0), cardinal]] : P(deg(degrees));
};
export const lab: Lab = {
  controls:[choice('start','Start state',['+','−','+i','0','1','−i']),choice('gate','Phase gate',['Z','S','T','P']),choice('phi','Angle for P (degrees)',angles,v=>v.gate==='P')],
  run:v=>{
    const start=ket(v.start),phase=v.gate==='P'?op('P('+v.phi+'°)',phaseMatrix(v.phi),0):gate(v.gate),h=gate('H');
    const baseline=probability(apply(start,h),0),after=probability(apply(apply(start,phase),h),0);
    const note=v.gate==='P'&&+v.phi%360===0?'P('+v.phi+'°) does nothing.':
      v.start==='0'||v.start==='1'?'On a basis input any phase is global; H gives 50/50 for every phase.':
      Math.abs(after-baseline)<1e-12?'Here the change between |+i⟩ and |−i⟩ leaves H-only odds unchanged: H alone cannot distinguish them. S† then H would, followed by measurement.':
      'H converts relative phase into different standard-basis odds.';
    const steps=sequence(start,[phase,h],note),last=steps.at(-1)!;
    last.rows=[...(last.rows??[]),row('P(1) after H alone',baseline),row('P(1) after phase then H',after)];
    return steps;
  }
};

const tReadout = probability(lab.run({ start: '+', gate: 'T', phi: '0' })[2].state!, 0);
const guessOdds = [0, 15, 50, 100];
export const guess = makeGuess({
  question: 'Start in |+⟩. Apply T and then H. About what is the chance of measuring 1?',
  choices: ['0%', '15%', '50%', '100%'],
  answer: guessOdds.indexOf(Math.round(tReadout * 100)),
  why: 'T adds a 45° relative phase. H then gives P(1) = sin²(22.5°) = (2 − √2)/4, about 14.6%.',
});
