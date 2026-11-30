// Guess then run: the reader picks an answer before the lab shows it.
// The answer index must be computed from the lesson's sim, never typed by hand, so it cannot drift from the lab.

export interface Guess { question: string; choices: readonly string[]; answer: number; why: string }

/** Checks a guess: 2 to 4 distinct, non-empty choices and an answer index inside them. */
export function makeGuess(g: Guess): Guess {
  const ok = g.question.trim() !== '' && g.why.trim() !== '' &&
    g.choices.length >= 2 && g.choices.length <= 4 &&
    g.choices.every((c) => c.trim() !== '') && new Set(g.choices).size === g.choices.length &&
    Number.isInteger(g.answer) && g.answer >= 0 && g.answer < g.choices.length;
  if (!ok) throw new Error('Invalid guess: ' + g.question);
  return g;
}
