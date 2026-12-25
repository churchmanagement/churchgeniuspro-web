/**
 * Anchor id for a feature card on /features, derived from its title
 * ("Report Builder" → "report-builder"). Used by the Features page for the
 * card ids and by the feature ticker for its links, so the two always agree.
 */
export function featureAnchor(title: string): string {
  return title
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
