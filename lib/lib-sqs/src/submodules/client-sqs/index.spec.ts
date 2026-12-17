import { describe, expect, test as it } from "vitest";

describe("client-sqs subpath", () => {
  it("exports the same as the client subpath", async () => {
    const alias: Record<string, unknown> = await import("./index");
    const main: Record<string, unknown> = await import("@aws-sdk/lib-sqs/client");
    const names = (m: Record<string, unknown>) =>
      Object.keys(m)
        .filter((k) => k !== "default")
        .sort();
    expect(names(alias)).toEqual(names(main));
    expect(alias.SQSClient).toBe(main.SQSClient);
    expect(alias.ReceiveMessageCommand).toBe(main.ReceiveMessageCommand);
    expect(alias.QueueDoesNotExist).toBe(main.QueueDoesNotExist);
  });
});
