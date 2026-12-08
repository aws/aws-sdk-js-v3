import { requireRequestsFrom } from "@aws-sdk/aws-util-test/src";
import { DynamoDBDocument } from "@aws-sdk/lib-dynamodb";
import { HttpResponse } from "@smithy/core/protocols";
import { describe, expect, test as it } from "vitest";

describe("DynamoDBDocument.fromConfig", () => {
  it("marshalls the request and unmarshalls the response through a client it created", async () => {
    const doc = DynamoDBDocument.fromConfig({
      region: "us-west-2",
      credentials: { accessKeyId: "INTEG", secretAccessKey: "INTEG" },
    });

    requireRequestsFrom(doc)
      .toMatch({
        hostname: /dynamodb/,
        body(json: string) {
          expect(JSON.parse(json)).toEqual({ TableName: "t", Key: { id: { S: "1" } } });
        },
      })
      .respondWith(
        new HttpResponse({
          statusCode: 200,
          headers: { "content-type": "application/x-amz-json-1.0" },
          body: Buffer.from(JSON.stringify({ Item: { id: { S: "1" }, count: { N: "2" } } })) as any,
        })
      );

    const { Item } = await doc.get({ TableName: "t", Key: { id: "1" } });
    expect(Item).toEqual({ id: "1", count: 2 });
    doc.destroy();
  });
});
