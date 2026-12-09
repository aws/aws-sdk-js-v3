import * as client from "@aws-sdk/client-sqs";
import { describe, expect, test as it } from "vitest";

describe("client-sqs subpath", () => {
  it("re-exports the client package", async () => {
    const subpath: Record<string, unknown> = await import("./index");
    expect(subpath.SQSClient).toBe(client.SQSClient);
    expect(subpath.ReceiveMessageCommand).toBe(client.ReceiveMessageCommand);
    expect(subpath.QueueDoesNotExist).toBe(client.QueueDoesNotExist);
  });
});
