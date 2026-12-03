import * as client from "@aws-sdk/client-sqs";
import { describe, expect, test as it } from "vitest";

import * as subpath from "./index";

describe("client-sqs subpath", () => {
  it("re-exports the client package", () => {
    expect(subpath.SQSClient).toBe(client.SQSClient);
    expect(subpath.ReceiveMessageCommand).toBe(client.ReceiveMessageCommand);
    expect(subpath.QueueDoesNotExist).toBe(client.QueueDoesNotExist);
  });
});
