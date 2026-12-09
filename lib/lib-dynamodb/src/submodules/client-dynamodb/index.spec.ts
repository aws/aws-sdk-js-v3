import * as client from "@aws-sdk/client-dynamodb";
import { describe, expect, test as it } from "vitest";

describe("client-dynamodb subpath", () => {
  it("re-exports the client package", async () => {
    const subpath: Record<string, unknown> = await import("./index");
    expect(subpath.DynamoDB).toBe(client.DynamoDB);
    expect(subpath.DynamoDBClient).toBe(client.DynamoDBClient);
    expect(subpath.ConditionalCheckFailedException).toBe(client.ConditionalCheckFailedException);
    expect(subpath.paginateListTables).toBe(client.paginateListTables);
  });
});
