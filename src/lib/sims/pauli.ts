import { bloch, probs } from '../quantum.ts';
import { choice, ket, kets, gate, sequence, row, type Lab } from './gate-lab.ts';
import { makeGuess } from '../guess.ts';
export const lab: Lab = {
  controls:[choice('start','Start state',kets),choice('axis','Pauli gate',['X','Y','Z']),choice('follow','Second operation',['Repeat Pauli','Hadamard'])],
  run:v=>sequence(ket(v.start),[gate(v.axis),gate(v.follow==='Hadamard'?'H':v.axis)],v.follow==='Hadamard'?'H combines the amplitudes: some phase changes alter the resulting Z odds.':'Two equal Pauli gates with no intervening measurement cancel.').map(s=>({...s,rows:[...(s.rows??[]),...bloch(s.state!).map((x,i)=>row(['Bloch x','Bloch y','Bloch z'][i],x))]}))
};

const phaseReadout = probs(lab.run({ start: '+', axis: 'Z', follow: 'Hadamard' })[2].state!);
export const guess = makeGuess({
  question: 'Start in |+⟩. Apply Z and then H. What does a Z measurement give?',
  choices: ['Always 0', 'Always 1', '50% for each'],
  answer: [phaseReadout[1] === 0, phaseReadout[0] === 0, Math.abs(phaseReadout[0] - .5) < 1e-12 && Math.abs(phaseReadout[1] - .5) < 1e-12].indexOf(true),
  why: 'Z changes |+⟩ to |−⟩ without changing Z odds. H then converts |−⟩ to |1⟩.',
});
