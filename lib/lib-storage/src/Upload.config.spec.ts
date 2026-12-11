import { S3Client } from "@aws-sdk/client-s3";
import { Agent } from "node:https";
import { afterEach, describe, expect, test as it, vi } from "vitest";

import { Upload } from "./index";

const credentials = { accessKeyId: "test", secretAccessKey: "test" };

const requestHandler = () =>
  ({
    handle: vi.fn(async () => ({
      response: { statusCode: 200, headers: { etag: '"abc"' }, body: Buffer.from("") },
    })),
  }) as any;

// Fakes S3 by command name, so clientConfig needs no requestHandler.
const mockSend = (respond: (name: string) => Promise<any>) =>
  vi.spyOn(S3Client.prototype, "send").mockImplementation(((command: any) => respond(command.constructor.name)) as any);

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
    mockSend(async () => ({ ETag: '"abc"' }));
    const destroy = vi.spyOn(S3Client.prototype, "destroy");
    await new Upload({
      clientConfig: { region: "us-west-2", credentials },
      params: { Bucket: "b", Key: "k", Body: "hello" },
    }).done();
    expect(destroy).toHaveBeenCalledOnce();
  });

  it("does not destroy a requestHandler passed in clientConfig", async () => {
    const handler = requestHandler();
    handler.destroy = vi.fn();
    for (const Key of ["k1", "k2"]) {
      await new Upload({
        clientConfig: { region: "us-west-2", credentials, requestHandler: handler },
        params: { Bucket: "b", Key, Body: "hello" },
      }).done();
    }
    expect(handler.handle).toHaveBeenCalledTimes(2);
    expect(handler.destroy).not.toHaveBeenCalled();
  });

  it("does not destroy the client when clientConfig has requestHandler options", async () => {
    mockSend(async () => ({ ETag: '"abc"' }));
    const destroy = vi.spyOn(S3Client.prototype, "destroy");
    const httpsAgent = new Agent({ keepAlive: true });
    await new Upload({
      clientConfig: { region: "us-west-2", credentials, requestHandler: { httpsAgent } },
      params: { Bucket: "b", Key: "k", Body: "hello" },
    }).done();
    expect(destroy).not.toHaveBeenCalled();
    httpsAgent.destroy();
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
    mockSend(async (name) => {
      if (name === "CreateMultipartUploadCommand") {
        return { UploadId: "u" };
      }
      if (name === "UploadPartCommand") {
        await upload.abort();
        return { ETag: '"p"' };
      }
      if (name === "AbortMultipartUploadCommand") {
        await new Promise((resolve) => setTimeout(resolve, 20));
        events.push("abort-request");
        return {};
      }
      throw new Error(`unexpected ${name}`);
    });
    vi.spyOn(S3Client.prototype, "destroy").mockImplementation(() => {
      events.push("destroy");
    });
    upload = new Upload({
      clientConfig: { region: "us-west-2", credentials },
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
      mockSend(async (name) => {
        if (name === "CreateMultipartUploadCommand") {
          return { UploadId: "u" };
        }
        await upload.abort();
        return new Promise(() => {});
      });
      const destroy = vi.spyOn(S3Client.prototype, "destroy").mockImplementation(() => {});
      upload = new Upload({
        clientConfig: { region: "us-west-2", credentials },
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
