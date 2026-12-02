export const siteConfig = {
  name: "Lighthouse App",
  description:
    "Audita la salud de tu web y obtén recomendaciones claras para mejorar rendimiento, SEO y buenas prácticas.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locales: ["es", "en"] as const,
  defaultLocale: "es" as const,
} as const;

export type Locale = (typeof siteConfig.locales)[number];
