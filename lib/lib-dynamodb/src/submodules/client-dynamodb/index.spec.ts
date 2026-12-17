import { describe, expect, test as it } from "vitest";

describe("client-dynamodb subpath", () => {
  it("exports the same as the client subpath", async () => {
    const alias: Record<string, unknown> = await import("./index");
    const main: Record<string, unknown> = await import("@aws-sdk/lib-dynamodb/client");
    const names = (m: Record<string, unknown>) =>
      Object.keys(m)
        .filter((k) => k !== "default")
        .sort();
    expect(names(alias)).toEqual(names(main));
    expect(alias.DynamoDB).toBe(main.DynamoDB);
    expect(alias.DynamoDBClient).toBe(main.DynamoDBClient);
    expect(alias.ConditionalCheckFailedException).toBe(main.ConditionalCheckFailedException);
    expect(alias.paginateListTables).toBe(main.paginateListTables);
  });
});
