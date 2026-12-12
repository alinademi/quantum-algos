// Stable element ids for a static build: the same page always gets the same ids,
// and two components with one prefix on a page still get different ids.
const counts = new Map<string, number>();

export function stableId(prefix: string, page: string): string {
  const key = `${page}\u0000${prefix}`;
  const n = (counts.get(key) ?? 0) + 1;
  counts.set(key, n);
  return `${prefix}${n}`;
}
