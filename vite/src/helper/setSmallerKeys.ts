export function setSmallerKeys<T extends Record<number | string, boolean>>(
  obj: T,
  a: number,
  value: boolean,
  startAt = 1
): Record<number | string, boolean> {
  const result: Record<number | string, boolean> = { ...obj };

  // Bestehende numerische Keys bis einschließlich `a` aktualisieren
  for (const key of Object.keys(result)) {
    const numKey = Number(key);
    if (!Number.isNaN(numKey) && numKey <= a) {
      result[key] = value;
    }
  }

  // Fehlende Ganzzahl-Keys von `startAt` bis einschließlich `a` anlegen/setzen
  const upperBound = Math.floor(a);
  for (let i = startAt; i <= upperBound; i++) {
    result[i] = value;
  }

  return result;
}
