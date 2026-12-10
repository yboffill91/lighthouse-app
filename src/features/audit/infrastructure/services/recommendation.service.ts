import type {
  Category,
  CategoryId,
} from "@/features/audit/models/category.model";
import {
  SEVERITY_RANK,
  type Recommendation,
} from "@/features/audit/models/recommendation.model";
import { CATEGORY_CATALOG } from "@/features/audit/infrastructure/catalog/category.catalog";
import { RECOMMENDATIONS } from "@/features/audit/infrastructure/catalog/recommendation.catalog";

const recommendationsById = new Map<string, Recommendation>(
  RECOMMENDATIONS.map((recommendation): [string, Recommendation] => [
    recommendation.id,
    recommendation,
  ]),
);

export function getCategory(categoryId: CategoryId): Category {
  return CATEGORY_CATALOG[categoryId];
}

export function getRecommendationById(
  recommendationId: string,
): Recommendation | undefined {
  return recommendationsById.get(recommendationId);
}

export function getRecommendationsByCategory(
  categoryId: CategoryId,
): Recommendation[] {
  return RECOMMENDATIONS.filter(
    (recommendation) => recommendation.categoryId === categoryId,
  );
}

/**
 * Prioriza quick wins: mayor impacto y menor esfuerzo.
 */
export function getPriorityScore(recommendation: Recommendation): number {
  return recommendation.impact / Math.max(recommendation.effort, 1);
}

export function sortRecommendations(
  recommendations: readonly Recommendation[],
): Recommendation[] {
  return [...recommendations].sort((left, right) => {
    const severityDelta =
      SEVERITY_RANK[right.severity] - SEVERITY_RANK[left.severity];
    if (severityDelta !== 0) return severityDelta;

    const priorityDelta = getPriorityScore(right) - getPriorityScore(left);
    if (priorityDelta !== 0) return priorityDelta;

    return left.id.localeCompare(right.id);
  });
}
