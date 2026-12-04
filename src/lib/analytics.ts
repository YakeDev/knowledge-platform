/** Drop private routes and remove URL parameters before recording a page view. */
export function publicAnalyticsUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    const path = url.pathname.toLowerCase();
    if (path === "/studio" || path.startsWith("/studio/") || path === "/api" || path.startsWith("/api/")) return null;
    url.search = "";
    url.hash = "";
    url.username = "";
    url.password = "";
    return url.toString();
  } catch {
    return null;
  }
}
