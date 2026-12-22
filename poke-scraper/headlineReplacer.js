export function parseGenerationKey(headline) {
  if (!headline) return null;

  // 1. Wikipedia-Suffix entfernen
  const cleaned = headline.replace(/\[Bearbeiten\s*\|\s*Quelltext bearbeiten\]/i, '').trim();
  // 2. Generation (Zahl vor ". Generation") extrahieren
  const genMatch = cleaned.match(/(\d+)\.\s*Generation/i);
  if (!genMatch) return [null];

  const gen = genMatch[1];

  // 3. Optionales "(...-Form)" auslesen, z. B. "(Alola-Form)" -> "alola"
  const formMatch = cleaned.match(/\(([^()]+?)-Form\)/i);
  if (!formMatch) {
    return [gen];
  }

  const formSlug = formMatch[1]
    .trim()
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return [gen,  formSlug ? `${formSlug}` : undefined]
}
