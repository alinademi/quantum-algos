// Shared contract for math calculation tools. Each lesson owns its calculation,
// parsing, domain checks and any stated numerical tolerance.
export class InputError extends RangeError {
  constructor(message: string) { super(message); this.name = 'InputError'; }
}

export type MathValues = Record<string, string>;
export type MathRow = { label: string; value: string };
export type MathControl = {
  key: string;
  label: string;
  initial: string;
  options?: { value: string; label: string }[];
  hint?: string;
};
export type MathLab = {
  controls: MathControl[];
  run: (values: MathValues) => MathRow[];
};

export function defaults(lab: MathLab): MathValues {
  const keys = new Set<string>();
  for (const control of lab.controls) {
    if (!/^[a-zA-Z0-9_-]+$/.test(control.key) || keys.has(control.key))
      throw new Error('Invalid or repeated math lab control key.');
    keys.add(control.key);
    if (!control.label.trim() || typeof control.initial !== 'string')
      throw new Error('Each math lab control needs a label and a starting value.');
    if (control.options) {
      const values = control.options.map(option => option.value);
      if (new Set(values).size !== values.length || !values.includes(control.initial))
        throw new Error('The choices for ' + control.label + ' must include a starting value and be distinct.');
    }
  }
  return Object.fromEntries(lab.controls.map(control => [control.key, control.initial]));
}

/** Check the control contract; the lesson checks the meaning of each input. */
export function runMathLab(lab: MathLab, values: MathValues): MathRow[] {
  const keys = Object.keys(defaults(lab));
  if (Object.keys(values).some(key => !keys.includes(key)))
    throw new InputError('Unknown setting.');
  for (const control of lab.controls) {
    if (!Object.hasOwn(values, control.key) || typeof values[control.key] !== 'string')
      throw new InputError('Enter a value for ' + control.label + '.');
    if (control.options && !control.options.some(option => option.value === values[control.key]))
      throw new InputError('Choose a listed value for ' + control.label + '.');
  }
  const rows = lab.run(values);
  if (!Array.isArray(rows) || rows.length === 0 || rows.some(row =>
    !row || typeof row.label !== 'string' || !row.label.trim() || typeof row.value !== 'string'))
    throw new Error('This calculation did not return results.');
  return rows;
}

/** Only input errors whose message is intended for readers are shown. */
export function calculationError(error: unknown): string {
  return error instanceof InputError && error.message
    ? error.message
    : 'Could not finish the calculation. Check your inputs and try again.';
}
