import { dagger, matMul, norm2, probs, type Matrix } from '../quantum.ts';
import { G, choice, kets, ket, gate, sequence, inverse, matrixGap, eye, fidelity, row, type Lab } from './gate-lab.ts';
import { makeGuess } from '../guess.ts';
/** Largest absolute entry of U†U − I, for a nonempty square matrix. */
export const unitaryError = (u: Matrix) => {
  if (!u.length || u.some(r => r.length !== u.length)) throw new RangeError('unitaryError requires a nonempty square matrix');
  return matrixGap(matMul(dagger(u),u),eye(u.length));
};
export const lab: Lab = {
  controls:[choice('start','Start state',['+','−',...kets.filter(x=>x!=='+'&&x!=='−')]),choice('gate','Gate',['H','X','S','T','Y','Z'])],
  run:v=>{const g=gate(v.gate);const steps=sequence(ket(v.start),[g,...inverse([g])],'Applying the adjoint with no intervening measurement returns the entire state.');steps.forEach(step=>{step.rows=[...(step.rows??[]),row('Total probability',norm2(step.state!))]});steps[1].rows!.push(row('Unitary check error: max |(U†U − I)ᵢⱼ|',unitaryError(G[v.gate]).toExponential(3)));steps[2].rows!.push(row('Fidelity to initial state |⟨ψ|φ⟩|²',fidelity(steps[0].state!,steps[2].state!)));return steps}
};

const returned = lab.run({ start: '+', gate: 'H' })[2].state!;
const returnedOdds = probs(returned);
export const guess = makeGuess({
  question: 'Start in |+⟩. Apply H and then its inverse, without measuring in between. What are the final Z odds?',
  choices: ['Always 0', 'Always 1', '50% for each'],
  answer: [returnedOdds[1] === 0, returnedOdds[0] === 0, Math.abs(returnedOdds[0] - .5) < 1e-12 && Math.abs(returnedOdds[1] - .5) < 1e-12].indexOf(true),
  why: 'H maps |+⟩ to |0⟩ and its inverse returns |+⟩. The two equal amplitudes give equal Z odds, even though an intermediate Z measurement at |0⟩ would have given 0.',
});
