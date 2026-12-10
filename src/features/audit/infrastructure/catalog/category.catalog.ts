import type {
  Category,
  CategoryId,
} from "@/features/audit/models/category.model";

export const CATEGORY_CATALOG = {
  performance: {
    id: "performance",
    name: {
      es: "Rendimiento",
      en: "Performance",
    },
    description: {
      es: "Velocidad de carga, estabilidad visual e interactividad.",
      en: "Load speed, visual stability, and interactivity.",
    },
  },
  seo: {
    id: "seo",
    name: {
      es: "SEO",
      en: "SEO",
    },
    description: {
      es: "Indexabilidad, metadatos y estructura para buscadores.",
      en: "Indexability, metadata, and structure for search engines.",
    },
  },
  "best-practices": {
    id: "best-practices",
    name: {
      es: "Buenas prácticas",
      en: "Best Practices",
    },
    description: {
      es: "Seguridad, compatibilidad y calidad técnica del sitio.",
      en: "Security, compatibility, and technical quality of the site.",
    },
  },
} as const satisfies Record<CategoryId, Category>;
