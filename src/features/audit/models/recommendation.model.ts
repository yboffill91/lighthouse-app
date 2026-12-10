import type { LocalizedText } from "@/shared/lib/localized-text";
import type { CategoryId } from "@/features/audit/models/category.model";

export type Severity = "critical" | "high" | "medium" | "low";

export type Rating = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export const SEVERITY_RANK: Readonly<Record<Severity, number>> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

export interface Recommendation {
  /** Slug estable y no traducido. */
  readonly id: string;
  readonly categoryId: CategoryId;
  readonly severity: Severity;
  /** 1 = impacto insignificante; 10 = impacto crítico. */
  readonly impact: Rating;
  /** 1 = cambio rápido; 10 = proyecto técnico grande. */
  readonly effort: Rating;
  readonly title: LocalizedText;
  /** Qué pasa y por qué importa. */
  readonly description: LocalizedText;
  /** Qué hacer para resolverlo. */
  readonly fix: LocalizedText;
  /** Auditorías de Lighthouse que pueden activar la recomendación. */
  readonly lighthouseAuditIds: readonly string[];
}
