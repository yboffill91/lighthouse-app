import type { Locale } from "@/shared/config/site";

/**
 * Texto que debe existir en todos los idiomas soportados.
 *
 * Al añadir un locale a `siteConfig.locales`, TypeScript obliga a completar
 * cada texto del catálogo.
 */
export type LocalizedText = Readonly<Record<Locale, string>>;
