import { S3Client } from "@aws-sdk/client-s3";
import { afterEach, describe, expect, test as it, vi } from "vitest";

import { Upload } from "./index";

const credentials = { accessKeyId: "test", secretAccessKey: "test" };

const requestHandler = () =>
  ({
    handle: vi.fn(async () => ({
      response: { statusCode: 200, headers: { etag: '"abc"' }, body: Buffer.from("") },
    })),
  }) as any;

describe("Upload clientConfig", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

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
  });

  it("does not create a client until done() is called", async () => {
    const upload = new Upload({
      clientConfig: { region: "us-west-2", credentials, requestHandler: requestHandler() },
      params: { Bucket: "b", Key: "k", Body: "hello" },
    });
    expect((upload as any).client).toBeUndefined();
    await upload.done();
    expect((upload as any).client).toBeInstanceOf(S3Client);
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

  it("destroys its client only after abort cleanup has finished", async () => {
    const events: string[] = [];
    let upload: Upload;
    const handler = {
      handle: vi.fn(async (request: any) => {
        const query = request.query ?? {};
        if (request.method === "POST" && "uploads" in query) {
          return {
            response: {
              statusCode: 200,
              headers: {},
              body: Buffer.from(
                "<InitiateMultipartUploadResult><Bucket>b</Bucket><Key>k</Key><UploadId>u</UploadId></InitiateMultipartUploadResult>"
              ),
            },
          };
        }
        if (request.method === "PUT") {
          await upload.abort();
          return { response: { statusCode: 200, headers: { etag: '"p"' }, body: Buffer.from("") } };
        }
        if (request.method === "DELETE") {
          await new Promise((resolve) => setTimeout(resolve, 20));
          events.push("abort-request");
          return { response: { statusCode: 204, headers: {}, body: Buffer.from("") } };
        }
        throw new Error(`unexpected ${request.method}`);
      }),
    } as any;

    const destroy = vi.spyOn(S3Client.prototype, "destroy").mockImplementation(() => {
      events.push("destroy");
    });
    upload = new Upload({
      clientConfig: { region: "us-west-2", credentials, requestHandler: handler },
      partSize: 5 * 1024 * 1024,
      params: { Bucket: "b", Key: "k", Body: Buffer.alloc(6 * 1024 * 1024) },
    });

    await expect(upload.done()).rejects.toMatchObject({ name: "AbortError" });
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(events).toEqual(["abort-request", "destroy"]);
  });

  it("destroys its client after a grace period if the upload never settles", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    try {
      let upload: Upload;
      const handler = {
        handle: async (request: any) => {
          if (request.method === "POST") {
            return {
              response: {
                statusCode: 200,
                headers: {},
                body: Buffer.from(
                  "<InitiateMultipartUploadResult><Bucket>b</Bucket><Key>k</Key><UploadId>u</UploadId></InitiateMultipartUploadResult>"
                ),
              },
            };
          }
          await upload.abort();
          return new Promise(() => {});
        },
      } as any;
      const destroy = vi.spyOn(S3Client.prototype, "destroy").mockImplementation(() => {});
      upload = new Upload({
        clientConfig: { region: "us-west-2", credentials, requestHandler: handler },
        params: { Bucket: "b", Key: "k", Body: Buffer.alloc(6 * 1024 * 1024) },
      });

      await expect(upload.done()).rejects.toMatchObject({ name: "AbortError" });
      expect(destroy).not.toHaveBeenCalled();
      await vi.advanceTimersByTimeAsync(30_000);
      expect(destroy).toHaveBeenCalledOnce();
    } finally {
      vi.useRealTimers();
    }
  });
});
