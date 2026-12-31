import { S3 } from "@aws-sdk/client-s3";
import { Readable } from "node:stream";
import { afterAll, beforeAll, describe, expect, test as it } from "vitest";

describe("S3 expect continue e2e test", () => {
  const s3 = new S3({
    region: "us-west-2",
    requestChecksumCalculation: "WHEN_REQUIRED",
    logger: { trace() {}, debug() {}, info() {}, warn() {}, error() {} },
  });

  let Bucket: string;

  beforeAll(async () => {
    Bucket = `s3-expect-continue-${crypto.randomUUID()}`;
    await s3.createBucket({ Bucket });
  });

  afterAll(async () => {
    await s3.deleteBucket({ Bucket }).catch(() => {});
  });

  it("sends no body bytes when S3 rejects a stream of unknown length", async () => {
    let bytesRead = 0;
    const chunk = Buffer.alloc(64 * 1024);
    const body = Readable.from(
      (async function* () {
        for (let i = 0; i < 640; i++) {
          bytesRead += chunk.length;
          yield chunk;
          await new Promise((resolve) => setTimeout(resolve, 5));
        }
      })()
    );

    const error = await s3.putObject({ Bucket, Key: "unknown-length", Body: body }).catch((e) => e);

    expect(error.name).toEqual("NotImplemented");
    expect(bytesRead).toEqual(0);
    body.destroy();
  });
}, 25_000);
