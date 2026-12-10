import { describe, expect, it } from "vitest";
import { parseServerEnv } from "@/shared/lib/env/server";

const validEnv = {
  PAGE_SPEED_API_KEY: "pagespeed-key",
  DATABASE_URL: "postgresql://user:password@localhost:5432/lighthouse",
  SESSION_SECRET: "s".repeat(32),
  IP_HASH_SECRET: "i".repeat(32),
  CRON_SECRET: "c".repeat(16),
};

describe("server environment", () => {
  it("accepts a complete environment", () => {
    const env = parseServerEnv(validEnv);

    expect(env.PAGE_SPEED_API_KEY).toBe("pagespeed-key");
    expect(env.TRUSTED_PROXY_HOPS).toBe(0);
  });

  it("coerces trusted proxy hops", () => {
    const env = parseServerEnv({
      ...validEnv,
      TRUSTED_PROXY_HOPS: "2",
    });

    expect(env.TRUSTED_PROXY_HOPS).toBe(2);
  });

  it("rejects missing secrets", () => {
    expect(() => parseServerEnv({})).toThrow(/Invalid server environment/);
  });

  it("rejects short secrets", () => {
    expect(() =>
      parseServerEnv({
        ...validEnv,
        SESSION_SECRET: "too-short",
      }),
    ).toThrow(/SESSION_SECRET/);
  });

  it("rejects invalid database URLs", () => {
    expect(() =>
      parseServerEnv({
        ...validEnv,
        DATABASE_URL: "not-a-database-url",
      }),
    ).toThrow(/DATABASE_URL/);
  });

  it("rejects out-of-range proxy hops", () => {
    expect(() =>
      parseServerEnv({
        ...validEnv,
        TRUSTED_PROXY_HOPS: "11",
      }),
    ).toThrow(/TRUSTED_PROXY_HOPS/);
  });
});
