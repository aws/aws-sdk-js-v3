import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { describe, expect, test as it, vi } from "vitest";

import { DynamoDBDocument } from "./DynamoDBDocument";
import { DynamoDBDocumentClient } from "./DynamoDBDocumentClient";

const credentials = { accessKeyId: "test", secretAccessKey: "test" };

describe("from(config)", () => {
  it("creates a DynamoDBDocument from client config", async () => {
    const doc = DynamoDBDocument.from({ region: "us-west-2", credentials });
    expect(doc).toBeInstanceOf(DynamoDBDocument);
    expect(await doc.config.region()).toBe("us-west-2");
  });

  it("creates a DynamoDBDocumentClient from client config", async () => {
    const doc = DynamoDBDocumentClient.from({ region: "us-west-2", credentials });
    expect(doc).toBeInstanceOf(DynamoDBDocumentClient);
    expect(await doc.config.region()).toBe("us-west-2");
  });

  it("accepts no arguments", () => {
    expect(DynamoDBDocument.from()).toBeInstanceOf(DynamoDBDocument);
  });

  it("takes the client path for a client from another package copy", () => {
    const foreign = {
      send: vi.fn(),
      config: new DynamoDBClient({ region: "us-west-2", credentials }).config,
      middlewareStack: new DynamoDBClient({ region: "us-west-2", credentials }).middlewareStack,
    } as any;
    const doc = DynamoDBDocument.from(foreign);
    expect(doc.config).toBe(foreign.config);
    expect((doc as any).ownedClient).toBeUndefined();
  });

  it("passes translateConfig through", () => {
    const translateConfig = { marshallOptions: { removeUndefinedValues: true } };
    const doc = DynamoDBDocument.from({ region: "us-west-2", credentials }, translateConfig);
    expect(doc.config.translateConfig).toBe(translateConfig);
  });

  it("sends requests through the created client", async () => {
    const doc = DynamoDBDocument.from({
      region: "us-west-2",
      credentials,
      requestHandler: {
        handle: async () => ({
          response: {
            statusCode: 200,
            headers: { "content-type": "application/x-amz-json-1.0" },
            body: Buffer.from(JSON.stringify({ Item: { id: { S: "1" } } })),
          },
        }),
      } as any,
    });
    const { Item } = await doc.get({ TableName: "t", Key: { id: "1" } });
    expect(Item).toEqual({ id: "1" });
  });
});

describe("destroy", () => {
  it("destroys a client created from config", () => {
    const doc = DynamoDBDocument.from({ region: "us-west-2", credentials });
    const destroy = vi.spyOn((doc as any).ownedClient as DynamoDBClient, "destroy");
    doc.destroy();
    expect(destroy).toHaveBeenCalledOnce();
  });

  it("does not destroy a client passed to from", () => {
    const client = new DynamoDBClient({ region: "us-west-2", credentials });
    const destroy = vi.spyOn(client, "destroy");
    DynamoDBDocument.from(client).destroy();
    expect(destroy).not.toHaveBeenCalled();
  });
});
