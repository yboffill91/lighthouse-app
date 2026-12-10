import { describe, expect, it } from "vitest";
import type { Recommendation } from "@/features/audit/models/recommendation.model";
import {
  getCategory,
  getPriorityScore,
  getRecommendationById,
  getRecommendationsByCategory,
  sortRecommendations,
} from "@/features/audit/infrastructure/services/recommendation.service";

function requireRecommendation(id: string): Recommendation {
  const recommendation = getRecommendationById(id);
  if (!recommendation) {
    throw new Error(`Missing recommendation fixture: ${id}`);
  }
  return recommendation;
}

describe("recommendation service", () => {
  it("resolves categories", () => {
    expect(getCategory("seo").name.en).toBe("SEO");
    expect(getCategory("best-practices").name.es).toBe("Buenas prácticas");
  });

  it("groups recommendations by category", () => {
    const performance = getRecommendationsByCategory("performance");
    expect(performance).toHaveLength(12);
    expect(
      performance.every(
        (recommendation) => recommendation.categoryId === "performance",
      ),
    ).toBe(true);
  });

  it("calculates priority as impact over effort", () => {
    const lcp = requireRecommendation("optimize-lcp-image");
    expect(getPriorityScore(lcp)).toBe(2.5);
  });

  it("sorts by severity first", () => {
    const recommended = sortRecommendations([
      requireRecommendation("minify-css-and-javascript"),
      requireRecommendation("optimize-lcp-image"),
    ]);

    expect(recommended[0]?.severity).toBe("critical");
    expect(recommended[1]?.severity).toBe("low");
  });

  it("sorts quick wins first within the same severity", () => {
    const recommended = sortRecommendations([
      requireRecommendation("remove-unused-javascript"),
      requireRecommendation("preload-critical-fonts"),
    ]);

    expect(recommended[0]?.id).toBe("preload-critical-fonts");
    expect(recommended[1]?.id).toBe("remove-unused-javascript");
  });

  it("returns undefined for unknown recommendations", () => {
    expect(getRecommendationById("unknown")).toBeUndefined();
  });
});
