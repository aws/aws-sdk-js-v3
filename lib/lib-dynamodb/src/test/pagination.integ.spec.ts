import { requireRequestsFrom } from "@aws-sdk/aws-util-test/src";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocument, paginateQuery, paginateScan } from "@aws-sdk/lib-dynamodb";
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

describe("paginator items()", () => {
  it("paginateScan(...).items() yields unmarshalled items across pages", async () => {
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
    for await (const item of paginateScan({ client: doc, pageSize: 2 }, { TableName: "t" }).items()) {
      items.push(item);
    }

    expect(items).toEqual([{ id: "a" }, { id: "b" }, { id: "d", n: 1 }]);
    expect(requests.map((r) => r.ExclusiveStartKey)).toEqual([undefined, { id: { S: "b" } }, { id: { S: "c" } }]);
    expect(requests[0].Limit).toBe(2);
  });

  it("paginateQuery(...).items() stops fetching when the caller breaks", async () => {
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

    for await (const item of paginateQuery(
      { client: doc },
      { TableName: "t", KeyConditionExpression: "id = :id", ExpressionAttributeValues: { ":id": "a" } }
    ).items()) {
      expect(item).toEqual({ id: "a" });
      break;
    }

    expect(requestCount).toBe(1);
  });

  it("doc.paginateScan(...).items() passes the client and pageSize", async () => {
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
        page({ Items: [{ id: { S: "a" } }], LastEvaluatedKey: { id: { S: "a" } } }),
        page({ Items: [{ id: { S: "b" } }] })
      );

    const items = [];
    for await (const item of doc.paginateScan({ TableName: "t" }, { pageSize: 1 }).items()) {
      items.push(item);
    }

    expect(items).toEqual([{ id: "a" }, { id: "b" }]);
    expect(requests.map((r) => r.Limit)).toEqual([1, 1]);
  });

  it("doc.paginateQuery(...) still yields pages", async () => {
    const doc = makeDoc();
    requireRequestsFrom(doc)
      .toMatch({ hostname: /dynamodb/ })
      .respondWith(page({ Items: [{ id: { S: "a" } }] }));

    const pages = [];
    for await (const p of doc.paginateQuery({
      TableName: "t",
      KeyConditionExpression: "id = :id",
      ExpressionAttributeValues: { ":id": "a" },
    })) {
      pages.push(p.Items);
    }

    expect(pages).toEqual([[{ id: "a" }]]);
  });
});
