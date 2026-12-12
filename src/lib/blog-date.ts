// Long date in UTC, so a build gives the same text on any machine timezone.
export const longDate = (d: Date): string =>
  d.toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
