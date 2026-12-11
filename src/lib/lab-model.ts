/** Models are descriptions of the lab, not claims about its hardware or complexity. */
export const labModels = {
  'Exact simulation': 'State or channel evolved from gates or a Hamiltonian (finite numerical approximation stated where applicable).',
  'Ideal probabilities': 'Theoretical odds, with no observed shots in this part.',
  'Sampled from ideal model': 'Software-generated draws from theoretical probabilities.',
  'Math calculation': 'An exact or numerical mathematical calculation, with numerical tolerance stated where applicable.',
  'Classical demo': 'A classical calculation illustrating the idea.',
  'Resource model': 'Calculated resource estimates, not measured performance.',
  'Real data': 'Sourced experimental measurements.',
} as const;
export type LabModel = keyof typeof labModels;
export function validLabModels(model: unknown): model is LabModel | LabModel[] {
  const models = Array.isArray(model) ? model : [model];
  if (!models.length) return false;
  const seen = new Set<string>();
  for (let i = 0; i < models.length; i++) {
    const m = models[i];
    if (!Object.hasOwn(models, i) || typeof m !== 'string' || !Object.hasOwn(labModels, m) || seen.has(m)) return false;
    seen.add(m);
  }
  return true;
}
