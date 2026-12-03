import * as client from "@aws-sdk/client-s3";
import { describe, expect, test as it } from "vitest";

import * as subpath from "./index";

describe("client-s3 subpath", () => {
  it("re-exports the client package", () => {
    expect(subpath.S3Client).toBe(client.S3Client);
    expect(subpath.GetObjectCommand).toBe(client.GetObjectCommand);
    expect(subpath.NoSuchKey).toBe(client.NoSuchKey);
  });
});
