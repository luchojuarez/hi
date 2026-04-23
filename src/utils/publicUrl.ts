/**
 * Absolute URL path for a file under `public/`, respecting Astro `base`
 * (e.g. GitHub Pages project sites at `/repo/`).
 */
export function publicUrl(path: string): string {
  let base = import.meta.env.BASE_URL;
  if (!base.endsWith("/")) base = `${base}/`;
  return `${base}${path.replace(/^\//, "")}`;
}
