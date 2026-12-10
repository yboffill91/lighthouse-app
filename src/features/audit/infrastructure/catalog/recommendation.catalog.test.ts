import { describe, expect, it } from "vitest";
import { CATEGORY_CATALOG } from "@/features/audit/infrastructure/catalog/category.catalog";
import {
  RECOMMENDATION_CATALOG_VERSION,
  RECOMMENDATIONS,
} from "@/features/audit/infrastructure/catalog/recommendation.catalog";

const SEVERITIES = new Set(["critical", "high", "medium", "low"]);

describe("recommendation catalog", () => {
  it("has a catalog version", () => {
    expect(RECOMMENDATION_CATALOG_VERSION).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it("includes the initial catalog of 30 recommendations", () => {
    expect(RECOMMENDATIONS).toHaveLength(30);
  });

  it("uses unique recommendation IDs", () => {
    const ids = RECOMMENDATIONS.map((recommendation) => recommendation.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("uses stable kebab-case IDs", () => {
    for (const recommendation of RECOMMENDATIONS) {
      expect(recommendation.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it("references existing categories", () => {
    for (const recommendation of RECOMMENDATIONS) {
      expect(CATEGORY_CATALOG[recommendation.categoryId]).toBeDefined();
    }
  });

  it("uses a valid severity", () => {
    for (const recommendation of RECOMMENDATIONS) {
      expect(SEVERITIES.has(recommendation.severity)).toBe(true);
    }
  });

  it("uses integer ratings from 1 to 10", () => {
    for (const recommendation of RECOMMENDATIONS) {
      for (const rating of [recommendation.impact, recommendation.effort]) {
        expect(Number.isInteger(rating)).toBe(true);
        expect(rating).toBeGreaterThanOrEqual(1);
        expect(rating).toBeLessThanOrEqual(10);
      }
    }
  });

  it("includes Lighthouse audit IDs", () => {
    for (const recommendation of RECOMMENDATIONS) {
      expect(recommendation.lighthouseAuditIds.length).toBeGreaterThan(0);
    }
  });

  it("has complete Spanish and English texts", () => {
    for (const recommendation of RECOMMENDATIONS) {
      for (const text of [
        recommendation.title,
        recommendation.description,
        recommendation.fix,
      ]) {
        expect(text.es.trim().length).toBeGreaterThan(0);
        expect(text.en.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("has complete category texts", () => {
    for (const category of Object.values(CATEGORY_CATALOG)) {
      expect(category.name.es.trim().length).toBeGreaterThan(0);
      expect(category.name.en.trim().length).toBeGreaterThan(0);
      expect(category.description.es.trim().length).toBeGreaterThan(0);
      expect(category.description.en.trim().length).toBeGreaterThan(0);
    }
  });
});
