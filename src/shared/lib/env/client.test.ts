import { describe, expect, it } from "vitest";
import { parseClientEnv } from "@/shared/lib/env/client";

describe("client environment", () => {
  it("falls back to localhost when the URL is missing", () => {
    expect(parseClientEnv({}).NEXT_PUBLIC_SITE_URL).toBe(
      "http://localhost:3000",
    );
  });

  it("accepts a valid public URL", () => {
    expect(
      parseClientEnv({
        NEXT_PUBLIC_SITE_URL: "https://lighthouse.example.com",
      }).NEXT_PUBLIC_SITE_URL,
    ).toBe("https://lighthouse.example.com");
  });

  it("rejects an invalid public URL", () => {
    expect(() => parseClientEnv({ NEXT_PUBLIC_SITE_URL: "not-a-url" })).toThrow(
      /Invalid client environment/,
    );
  });
});
