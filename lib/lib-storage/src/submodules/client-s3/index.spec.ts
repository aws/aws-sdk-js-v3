import * as client from "@aws-sdk/client-s3";
import { describe, expect, test as it } from "vitest";

describe("client-s3 subpath", () => {
  it("re-exports the client package", async () => {
    const subpath: Record<string, unknown> = await import("./index");
    expect(subpath.S3Client).toBe(client.S3Client);
    expect(subpath.GetObjectCommand).toBe(client.GetObjectCommand);
    expect(subpath.NoSuchKey).toBe(client.NoSuchKey);
  });
});
