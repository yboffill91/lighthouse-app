import { clientEnv } from "@/shared/lib/env/client";

export const siteConfig = {
  name: "Lighthouse App",
  description:
    "Audita la salud de tu web y obtén recomendaciones claras para mejorar rendimiento, SEO y buenas prácticas.",
  url: clientEnv.NEXT_PUBLIC_SITE_URL,
  locales: ["es", "en"] as const,
  defaultLocale: "es" as const,
} as const;

export type Locale = (typeof siteConfig.locales)[number];
