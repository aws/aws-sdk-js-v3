import { describe, expect, test as it } from "vitest";

describe("client-s3 subpath", () => {
  it("exports the same as the client subpath", async () => {
    const alias: Record<string, unknown> = await import("./index");
    const main: Record<string, unknown> = await import("@aws-sdk/lib-transfer-manager/client");
    const names = (m: Record<string, unknown>) =>
      Object.keys(m)
        .filter((k) => k !== "default")
        .sort();
    expect(names(alias)).toEqual(names(main));
    expect(alias.S3Client).toBe(main.S3Client);
    expect(alias.GetObjectCommand).toBe(main.GetObjectCommand);
    expect(alias.NoSuchKey).toBe(main.NoSuchKey);
  });
});
