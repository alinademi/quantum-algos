// Guess then run: the reader picks an answer before the lab shows it.
// The answer index must be computed from the lesson's sim, never typed by hand, so it cannot drift from the lab.

export interface Guess { question: string; choices: readonly string[]; answer: number; why: string }

/** Checks 2 to 4 dense, visibly distinct choices; whitespace comparison never changes the text. */
export function makeGuess(g: Guess): Guess {
  const invalid = () => { throw new Error('Invalid guess: ' + g?.question); };
  if (typeof g?.question !== 'string' || !g.question.trim() || typeof g.why !== 'string' || !g.why.trim() ||
    !Array.isArray(g.choices) || g.choices.length < 2 || g.choices.length > 4 ||
    !Number.isInteger(g.answer) || g.answer < 0 || g.answer >= g.choices.length) invalid();
  const visible = new Set<string>();
  for (let i = 0; i < g.choices.length; i++) {
    const choice = g.choices[i];
    if (!Object.hasOwn(g.choices, i) || typeof choice !== 'string') invalid();
    const label = choice.trim().replace(/\s+/g, ' ');
    if (!label || visible.has(label)) invalid();
    visible.add(label);
  }
  return g;
}
