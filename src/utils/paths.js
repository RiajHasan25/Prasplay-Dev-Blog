// -----------------------------------------------------------------------------
// Base-aware internal links
// -----------------------------------------------------------------------------
// Astro's BASE_URL includes the repository prefix on GitHub Pages. Centralizing
// path creation keeps internal links working both locally and after deployment.
export function withBase(path = '') {
  const normalizedPath = String(path).replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${normalizedPath}`;
}
