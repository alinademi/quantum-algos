import test from 'node:test';
import assert from 'node:assert/strict';
import { guess as g0 } from './pell-number-fields.ts';
import { guess as g1 } from './measurement-problem.ts';
import { guess as g2 } from './purification.ts';
import { guess as g3 } from './no-cloning.ts';
import { guess as g4 } from './decoherence.ts';
import { guess as g5 } from './distance-measures.ts';
import { guess as g6 } from './discrete-log.ts';
import { guess as g7 } from './regev-factoring.ts';
import { guess as g8 } from './bell-test.ts';
import { guess as g9 } from './shor.ts';
test('notation follow-up guesses agree with independent worked examples',()=>{
  // Exact norm, reversible measurement, unchanged marginal, correlated copier,
  // independent overlap multiplication, trace distance, modular relations and CHSH.
  const expected=['1','100%','80%','No','About 45%','About 71%','0','4','Yes','4'];
  [g0,g1,g2,g3,g4,g5,g6,g7,g8,g9].forEach((g,i)=>assert.equal(g.choices[g.answer],expected[i]));
});
