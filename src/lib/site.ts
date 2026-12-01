export const site = {
  name: "YAKEDEV",
  description: "Une bibliothèque ouverte pour comprendre l’informatique, construire des logiciels et explorer la recherche en sécurité.",
};
export function siteUrl(): string | undefined {
  const candidate = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined);
  if (!candidate) return undefined;
  const url = new URL(candidate);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) throw new Error("Invalid SITE_URL");
  return url.origin;
}
export const dateLabel = (date: string) => new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(date));
