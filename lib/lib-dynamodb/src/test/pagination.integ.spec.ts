import { requireRequestsFrom } from "@aws-sdk/aws-util-test/src";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocument, paginateQueryItems, paginateScanItems } from "@aws-sdk/lib-dynamodb";
import { HttpResponse } from "@smithy/core/protocols";
import { describe, expect, test as it } from "vitest";

const page = (body: object) =>
  new HttpResponse({
    statusCode: 200,
    headers: { "content-type": "application/x-amz-json-1.0" },
    body: Buffer.from(JSON.stringify(body)),
  });

const makeDoc = () =>
  DynamoDBDocument.from(
    new DynamoDBClient({
      region: "us-west-2",
      credentials: { accessKeyId: "TEST", secretAccessKey: "TEST" },
    })
  );

describe("item paginators", () => {
  it("paginateScanItems yields unmarshalled items across pages", async () => {
    const doc = makeDoc();
    const requests: any[] = [];
    requireRequestsFrom(doc)
      .toMatch({
        hostname: /dynamodb/,
        body(json: string) {
          requests.push(JSON.parse(json));
        },
      })
      .respondWith(
        page({ Items: [{ id: { S: "a" } }, { id: { S: "b" } }], LastEvaluatedKey: { id: { S: "b" } } }),
        page({ Items: [], LastEvaluatedKey: { id: { S: "c" } } }),
        page({ Items: [{ id: { S: "d" }, n: { N: "1" } }] })
      );

    const items = [];
    for await (const item of paginateScanItems({ client: doc, pageSize: 2 }, { TableName: "t" })) {
      items.push(item);
    }

    expect(items).toEqual([{ id: "a" }, { id: "b" }, { id: "d", n: 1 }]);
    expect(requests.map((r) => r.ExclusiveStartKey)).toEqual([undefined, { id: { S: "b" } }, { id: { S: "c" } }]);
    expect(requests[0].Limit).toBe(2);
  });

  it("paginateQueryItems stops fetching when the caller breaks", async () => {
    const doc = makeDoc();
    let requestCount = 0;
    requireRequestsFrom(doc)
      .toMatch({
        hostname: /dynamodb/,
        body() {
          requestCount++;
        },
      })
      .respondWith(
        page({ Items: [{ id: { S: "a" } }, { id: { S: "b" } }], LastEvaluatedKey: { id: { S: "b" } } }),
        page({ Items: [{ id: { S: "c" } }] })
      );

    for await (const item of paginateQueryItems(
      { client: doc },
      { TableName: "t", KeyConditionExpression: "id = :id", ExpressionAttributeValues: { ":id": "a" } }
    )) {
      expect(item).toEqual({ id: "a" });
      break;
    }

    expect(requestCount).toBe(1);
  });
});
