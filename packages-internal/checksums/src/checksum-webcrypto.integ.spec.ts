// @vitest-environment happy-dom
import { requireRequestsFrom } from "@aws-sdk/aws-util-test/src";
import { ChecksumAlgorithm, S3 } from "@aws-sdk/client-s3";
import { Sha256Js, Sha256WebCrypto } from "@smithy/core/checksum";
import { HttpResponse } from "@smithy/core/protocols";
import type { ChecksumConstructor } from "@smithy/types";
import { createHash } from "node:crypto";
import { afterEach, describe, expect, test as it, vi } from "vitest";

import { Sha1Js } from "./submodules/sha/sha1/Sha1Js";
import { Sha1WebCrypto } from "./submodules/sha/sha1/Sha1WebCrypto";
import { Sha512Js } from "./submodules/sha/sha512/Sha512Js";
import { Sha512WebCrypto } from "./submodules/sha/sha512/Sha512WebCrypto";

const MiB = 1024 * 1024;

type Algorithm = {
  id: ChecksumAlgorithm;
  header: string;
  nodeHash: string;
  Js: { prototype: { update(data: Uint8Array): void } };
  WebCrypto: {
    withOptions(options: { maxPendingBytes?: number }): ChecksumConstructor;
    new (secret?: unknown, options?: { maxPendingBytes?: number }): unknown;
  };
};

const ALGORITHMS: Algorithm[] = [
  {
    id: ChecksumAlgorithm.SHA1,
    header: "x-amz-checksum-sha1",
    nodeHash: "sha1",
    Js: Sha1Js,
    WebCrypto: Sha1WebCrypto as any,
  },
  {
    id: ChecksumAlgorithm.SHA256,
    header: "x-amz-checksum-sha256",
    nodeHash: "sha256",
    Js: Sha256Js,
    WebCrypto: Sha256WebCrypto as any,
  },
  {
    id: ChecksumAlgorithm.SHA512,
    header: "x-amz-checksum-sha512",
    nodeHash: "sha512",
    Js: Sha512Js,
    WebCrypto: Sha512WebCrypto as any,
  },
];

// WHY: same attachment seam as checksum-s3.e2e.spec.ts; the extension lands the constructor in
// runtimeConfig.checksumAlgorithms[id], which the flexible-checksums middleware resolves by algorithm id.
function checksumsExtension(constructors: Record<string, ChecksumConstructor>) {
  return {
    configure(extensionConfiguration: any) {
      for (const [id, ctor] of Object.entries(constructors)) {
        extensionConfiguration.addChecksumAlgorithm({
          algorithmId: () => id,
          checksumConstructor: () => ctor,
        });
      }
    },
  };
}

function body(size: number): Uint8Array {
  const b = new Uint8Array(size);
  for (let i = 0; i < size; ++i) {
    b[i] = (i * 31 + 7) & 0xff;
  }
  return b;
}

describe("SHA WebCrypto maxPendingBytes through the S3 client in happy-dom", { timeout: 120_000 }, () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe.each(ALGORITHMS)("$id", (algo) => {
    async function putAndGet(
      size: number,
      options: { maxPendingBytes?: number } | undefined,
      mode: "withOptions" | "default" = "withOptions"
    ) {
      const ctor = mode === "default" ? (algo.WebCrypto as any) : algo.WebCrypto.withOptions(options ?? {});
      const client = new S3({
        region: "us-west-2",
        credentials: { accessKeyId: "INTEG", secretAccessKey: "INTEG" },
        extensions: [checksumsExtension({ [algo.id]: ctor })],
      });

      const data = body(size);
      // Computed with node:crypto before the spies are installed.
      const expectedChecksum = createHash(algo.nodeHash).update(data).digest("base64");

      requireRequestsFrom(client)
        .toMatch(
          {
            method: "PUT",
            hostname: "s3.us-west-2.amazonaws.com",
            path: "/b/k",
            headers: {
              "x-amz-sdk-checksum-algorithm": algo.id,
              [algo.header]: expectedChecksum,
            },
          },
          {
            method: "GET",
            hostname: "s3.us-west-2.amazonaws.com",
            path: "/b/k",
            headers: { "x-amz-checksum-mode": "ENABLED" },
          }
        )
        .respondWith(
          new HttpResponse({ statusCode: 200, headers: { etag: '"mock"' } }),
          new HttpResponse({
            statusCode: 200,
            headers: {
              "content-type": "application/octet-stream",
              "content-length": String(size),
              [algo.header]: expectedChecksum,
            },
            body: new ReadableStream<Uint8Array>({
              start(controller) {
                controller.enqueue(data);
                controller.close();
              },
            }),
          })
        );

      const jsUpdate = vi.spyOn(algo.Js.prototype, "update");
      const digest = vi.spyOn(globalThis.crypto.subtle, "digest");

      await client.putObject({
        Bucket: "b",
        Key: "k",
        Body: data,
        ContentLength: size,
        ChecksumAlgorithm: algo.id,
      });
      const putCalls = {
        js: jsUpdate.mock.calls.length,
        digest: digest.mock.calls.length,
      };

      const get = await client.getObject({
        Bucket: "b",
        Key: "k",
        ChecksumMode: "ENABLED",
      });
      const retrieved = await get.Body?.transformToByteArray();
      expect(retrieved?.byteLength).toBe(size);
      expect(Buffer.compare(retrieved as Uint8Array, data)).toBe(0);

      return {
        put: putCalls,
        get: {
          js: jsUpdate.mock.calls.length - putCalls.js,
          digest: digest.mock.calls.length - putCalls.digest,
        },
      };
    }

    it("stays on crypto.subtle below a lowered limit", async () => {
      const { put, get } = await putAndGet(1023, { maxPendingBytes: 1024 });
      expect(put.js).toBe(0);
      expect(put.digest).toBe(1);
      expect(get.js).toBe(0);
      expect(get.digest).toBe(1);
    });

    it("falls back to the JS implementation at a lowered limit", async () => {
      const { put, get } = await putAndGet(1024, { maxPendingBytes: 1024 });
      expect(put.js).toBeGreaterThan(0);
      expect(put.digest).toBe(0);
      expect(get.js).toBeGreaterThan(0);
      expect(get.digest).toBe(0);
    });

    it("stays on crypto.subtle above 8 MiB when the limit is raised", async () => {
      const { put, get } = await putAndGet(9 * MiB, {
        maxPendingBytes: Infinity,
      });
      expect(put.js).toBe(0);
      expect(put.digest).toBe(1);
      expect(get.js).toBe(0);
      expect(get.digest).toBe(1);
    });

    it("keeps the 8 MiB default when no options are given", async () => {
      const below = await putAndGet(64 * 1024, undefined, "default");
      expect(below.put.js).toBe(0);
      expect(below.put.digest).toBe(1);
      expect(below.get.js).toBe(0);
      expect(below.get.digest).toBe(1);

      vi.restoreAllMocks();
      const at = await putAndGet(8 * MiB, undefined, "default");
      expect(at.put.js).toBeGreaterThan(0);
      expect(at.put.digest).toBe(0);
      expect(at.get.js).toBeGreaterThan(0);
      expect(at.get.digest).toBe(0);
    });
  });
});
