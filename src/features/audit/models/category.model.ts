import type { LocalizedText } from "@/shared/lib/localized-text";

export type CategoryId = "performance" | "seo" | "best-practices";

export interface Category {
  readonly id: CategoryId;
  readonly name: LocalizedText;
  readonly description: LocalizedText;
}
