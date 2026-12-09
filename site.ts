// Adresse publique du site. Vercel fournit VERCEL_PROJECT_PRODUCTION_URL tout seul ;
// NEXT_PUBLIC_SITE_URL sert seulement si tu achètes un nom de domaine (ex. https://fantomes.fr).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
