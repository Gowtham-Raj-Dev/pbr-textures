const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

/** Prefixes a root-relative path with NEXT_PUBLIC_BASE_PATH so GitHub Pages subpath & custom domain both work. */
export function asset(path: string): string {
  if (!path) return BASE_PATH || "/";
  if (/^https?:\/\//i.test(path) || path.startsWith("mailto:") || path.startsWith("#")) {
    return path;
  }
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}
