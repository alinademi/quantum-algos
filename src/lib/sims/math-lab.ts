// Shared contract for math calculation tools. Each lesson owns its calculation,
// parsing, domain checks and any stated numerical tolerance.
export class InputError extends RangeError {
  constructor(message: string) { super(message); this.name = 'InputError'; }
}

// Accept the minus sign printed in lesson hints as well as ASCII minus.
export const numericInput = (text: string): string => text.trim().replaceAll('−', '-');

/** For integer bounds, compare the entered decimal exactly before converting it to Number. */
export function parseBoundedDecimal(text: string, label: string, low: number, high: number, maxLength: number): number {
  const s = numericInput(text);
  const parts = s.length <= maxLength && /^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))$/.exec(s);
  if (!parts) throw new InputError(label + ': enter a decimal number of at most ' + maxLength + ' characters.');
  const decimals = parts[3] ?? parts[4] ?? '';
  const scale = 10n ** BigInt(decimals.length);
  const magnitude = BigInt((parts[2] || '0') + decimals);
  const value = parts[1] === '-' ? -magnitude : magnitude;
  if (value < BigInt(low) * scale || value > BigInt(high) * scale)
    throw new InputError(label + ': enter a decimal between ' + low + ' and ' + high + '.');
  return Number(s);
}

export function parseDecimal(text: string, label: string, low: number, high: number): number {
  const s = numericInput(text);
  if (!/^[+-]?(?:\d{1,4}(?:\.\d{0,6})?|\.\d{1,6})$/.test(s))
    throw new InputError(label + ' must be a decimal number with at most six decimal places.');
  const n = Number(s);
  if (!Number.isFinite(n) || n < low || n > high)
    throw new InputError(label + ' must be between ' + String(low).replace('-', '−') + ' and ' + String(high).replace('-', '−') + '.');
  return n;
}

/** Shared Gaussian-integer syntax. Legacy coordinate pairs remain accepted
 * where a comma is not the separator between vector entries. */
export function parseComplexParts(text: string, label: string, digits: number, allowPair = false, bound?: bigint): [bigint, bigint] {
  const s = numericInput(text), integer = '[+-]?\\d{1,' + digits + '}';
  const both = s.match(new RegExp('^(' + integer + ')\\s*([+-])\\s*(\\d{0,' + digits + '})i$'));
  const imag = s.match(new RegExp('^([+-]?)(\\d{0,' + digits + '})i$'));
  const pair = allowPair ? s.match(new RegExp('^(' + integer + ')\\s*,\\s*(' + integer + ')$')) : null;
  const result: [bigint, bigint] | null =
    new RegExp('^' + integer + '$').test(s) ? [BigInt(s), 0n] :
    both ? [BigInt(both[1]), BigInt(both[2] + (both[3] || '1'))] :
    imag ? [0n, BigInt(imag[1] + (imag[2] || '1'))] :
    pair ? [BigInt(pair[1]), BigInt(pair[2])] : null;
  const range = bound === undefined ? 'at most ' + digits + ' digits per part' : 'parts from -' + bound + ' to ' + bound;
  if (!result) throw new InputError(label + ': enter whole-number coordinates such as 3, i or 3-2i (' + range + ').');
  if (bound !== undefined && result.some(x => x < -bound || x > bound))
    throw new InputError(label + ': use real and imaginary parts from -' + bound + ' to ' + bound + '.');
  return result;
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
  if (!Array.isArray(lab.controls)) throw new Error('Invalid math lab controls.');
  const keys = new Set<string>();
  for (let i = 0; i < lab.controls.length; i++) {
    const control = lab.controls[i];
    if (!Object.hasOwn(lab.controls, i) || !control || typeof control.key !== 'string' ||
      !/^[a-zA-Z0-9_-]+$/.test(control.key) || keys.has(control.key))
      throw new Error('Invalid or repeated math lab control key.');
    keys.add(control.key);
    if (typeof control.label !== 'string' || !control.label.trim() || typeof control.initial !== 'string')
      throw new Error('Each math lab control needs a label and a starting value.');
    if (control.options !== undefined) {
      const fail = () => { throw new Error('The choices for ' + control.label + ' must have labels, include a starting value and be distinct.'); };
      if (!Array.isArray(control.options) || !control.options.length) fail();
      const values = new Set<string>();
      for (let j = 0; j < control.options.length; j++) {
        const option = control.options[j];
        if (!Object.hasOwn(control.options, j) || !option || typeof option.label !== 'string' || !option.label.trim() ||
          typeof option.value !== 'string' || values.has(option.value)) fail();
        values.add(option.value);
      }
      if (!values.has(control.initial)) fail();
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
  if (!Array.isArray(rows) || rows.length === 0) throw new Error('This calculation did not return results.');
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (!Object.hasOwn(rows, i) || !row || typeof row.label !== 'string' || !row.label.trim() || typeof row.value !== 'string')
      throw new Error('This calculation did not return results.');
  }
  return rows;
}

/** One plain sentence for screen readers: "Result: label, value. label, value." */
export function resultAnnouncement(rows: MathRow[]): string {
  if (!rows.length) return '';
  const part = (row: MathRow) => [row.label, row.value].map(t => t.replace(/\s+/g, ' ').trim().replace(/\.+$/, '')).filter(Boolean).join(', ');
  return 'Result: ' + rows.map(part).join('. ') + '.';
}

/** Only input errors whose message is intended for readers are shown. */
export function calculationError(error: unknown): string {
  return error instanceof InputError && error.message
    ? error.message
    : 'Could not finish the calculation. Check your inputs and try again.';
}
