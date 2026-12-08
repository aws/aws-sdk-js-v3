import { S3Client } from "@aws-sdk/client-s3";
import { describe, expect, test as it, vi } from "vitest";

import { Upload } from "./index";

const credentials = { accessKeyId: "test", secretAccessKey: "test" };

const requestHandler = () =>
  ({
    handle: vi.fn(async () => ({
      response: { statusCode: 200, headers: { etag: '"abc"' }, body: Buffer.from("") },
    })),
  }) as any;

describe("Upload clientConfig", () => {
  it("creates a client from clientConfig and uploads", async () => {
    const handler = requestHandler();
    const upload = new Upload({
      clientConfig: { region: "us-west-2", credentials, requestHandler: handler },
      params: { Bucket: "b", Key: "k", Body: "hello" },
    });
    const result = await upload.done();
    expect(handler.handle).toHaveBeenCalledOnce();
    expect(result.ETag).toBe('"abc"');
  });

  it("destroys a client it created after done()", async () => {
    const destroy = vi.spyOn(S3Client.prototype, "destroy");
    await new Upload({
      clientConfig: { region: "us-west-2", credentials, requestHandler: requestHandler() },
      params: { Bucket: "b", Key: "k", Body: "hello" },
    }).done();
    expect(destroy).toHaveBeenCalledOnce();
    destroy.mockRestore();
  });

  it("does not destroy a client passed in", async () => {
    const client = new S3Client({ region: "us-west-2", credentials, requestHandler: requestHandler() });
    const destroy = vi.spyOn(client, "destroy");
    await new Upload({ client, params: { Bucket: "b", Key: "k", Body: "hello" } }).done();
    expect(destroy).not.toHaveBeenCalled();
  });

  it("prefers client over clientConfig", async () => {
    const handler = requestHandler();
    const client = new S3Client({ region: "us-west-2", credentials, requestHandler: handler });
    await new Upload({
      client,
      clientConfig: { region: "eu-west-1", credentials, requestHandler: requestHandler() },
      params: { Bucket: "b", Key: "k", Body: "hello" },
    }).done();
    expect(handler.handle).toHaveBeenCalledOnce();
  });

  it("throws without client or clientConfig", () => {
    expect(() => new Upload({ params: { Bucket: "b", Key: "k", Body: "hello" } })).toThrow(/requires a AWS client/);
  });

  it("still validates input when given clientConfig", () => {
    expect(
      () =>
        new Upload({
          clientConfig: { region: "us-west-2", credentials },
          partSize: 1,
          params: { Bucket: "b", Key: "k", Body: "hello" },
        })
    ).toThrow(/EntityTooSmall/);
  });
});
