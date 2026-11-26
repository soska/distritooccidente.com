import type { Site } from '@/data/site';

/** Une las partes del domicilio que existan; devuelve '' si no hay ninguna. */
export function formatAddress(address: Site['address']): string {
  const { street, neighborhood, city, state, zip } = address;
  return [street, neighborhood, city, state, zip && `C.P. ${zip}`].filter(Boolean).join(', ');
}

/** Agrupa una lista por una llave, conservando el orden alfabético de los grupos. */
export function groupBy<T>(items: T[], key: (item: T) => string): [string, T[]][] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    groups.set(k, [...(groups.get(k) ?? []), item]);
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b, 'es'));
}
