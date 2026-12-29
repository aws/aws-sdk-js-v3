import { readFileSync } from "node:fs";
import { join } from "node:path";

import * as staticDynamoDB from "@aws-sdk/client-dynamodb";
import * as staticS3 from "@aws-sdk/client-s3";
import { describe, expect, test as it } from "vitest";

import { createDynamicClient } from "./createDynamicClient";

const modelsPath = join(__dirname, "..", "..", "..", "codegen", "sdk-codegen", "aws-models");
const loadModel = (name: string) => JSON.parse(readFileSync(join(modelsPath, name + ".json"), "utf-8"));

const region = "us-west-2";
const waiterConfig = { maxWaitTime: 10, minDelay: 1 };

describe("dynamic-client e2e: DynamoDB paginators and waiters", () => {
  const dynamic = createDynamicClient(loadModel("dynamodb"));
  const dynamicClient = new dynamic.DynamoDB({ region });
  const staticClient = new staticDynamoDB.DynamoDB({ region });
  const TableName = `dynamic-client-e2e-absent-${crypto.randomUUID()}`;

  it("exports paginators and waiters with the same calling signature as the static client", () => {
    expectSameSignatures(dynamic, staticDynamoDB, dynamicClient, staticClient, [
      "paginateListTables",
      "paginateScan",
      "waitUntilTableExists",
      "waitUntilTableNotExists",
    ]);
  });

  it("paginates ListTables items like the static client", async () => {
    const pages = await take(staticDynamoDB.paginateListTables({ client: staticClient, pageSize: 1 }, {}));
    const viaStatic = await take(staticDynamoDB.paginateListTables({ client: staticClient, pageSize: 1 }, {}).items());
    const viaDynamic = await take(dynamic.paginateListTables({ client: dynamicClient, pageSize: 1 }, {}).items());
    const viaStaticAggregate = await take(staticClient.paginateListTables({}, { pageSize: 1 }).items());
    const viaAggregate = await take(dynamicClient.paginateListTables({}, { pageSize: 1 }).items());

    expect(viaStatic).toEqual(pages.flatMap((page) => page.TableNames).slice(0, 2));
    expect(viaDynamic).toEqual(viaStatic);
    expect(viaStaticAggregate).toEqual(viaStatic);
    expect(viaAggregate).toEqual(viaStatic);
  }, 20_000);

  it("waits for an absent table with waitUntilTableNotExists like the static client", async () => {
    const viaStatic = await staticDynamoDB.waitUntilTableNotExists(
      { ...waiterConfig, client: staticClient },
      { TableName }
    );
    const viaDynamic = await dynamic.waitUntilTableNotExists({ ...waiterConfig, client: dynamicClient }, { TableName });
    const viaStaticAggregate = await staticClient.waitUntilTableNotExists({ TableName }, waiterConfig);
    const viaAggregate = await dynamicClient.waitUntilTableNotExists({ TableName }, waiterConfig);

    expect(viaStatic.state).toBe("SUCCESS");
    expect(viaDynamic.state).toBe(viaStatic.state);
    expect(viaStaticAggregate.state).toBe(viaStatic.state);
    expect(viaAggregate.state).toBe(viaStatic.state);
  }, 20_000);
});

describe("dynamic-client e2e: S3 paginators and waiters", () => {
  const dynamic = createDynamicClient(loadModel("s3"));
  const dynamicClient = new dynamic.S3({ region });
  const staticClient = new staticS3.S3({ region });
  const Bucket = `dyn-e2e-absent-${crypto.randomUUID()}`;

  it("exports paginators and waiters with the same calling signature as the static client", () => {
    expectSameSignatures(dynamic, staticS3, dynamicClient, staticClient, [
      "paginateListBuckets",
      "paginateListObjectsV2",
      "waitUntilBucketExists",
      "waitUntilBucketNotExists",
      "waitUntilObjectExists",
      "waitUntilObjectNotExists",
    ]);
  });

  it("paginates ListBuckets like the static client", async () => {
    const bucketNames = (pages: any[]) => pages.map((page) => (page.Buckets ?? []).map((bucket: any) => bucket.Name));

    const viaStatic = await take(staticS3.paginateListBuckets({ client: staticClient, pageSize: 1 }, {}));
    const viaDynamic = await take(dynamic.paginateListBuckets({ client: dynamicClient, pageSize: 1 }, {}));
    const viaStaticAggregate = await take(staticClient.paginateListBuckets({}, { pageSize: 1 }));
    const viaAggregate = await take(dynamicClient.paginateListBuckets({}, { pageSize: 1 }));

    expect(viaStatic.length).toBeGreaterThan(0);
    expect(bucketNames(viaDynamic)).toEqual(bucketNames(viaStatic));
    expect(bucketNames(viaStaticAggregate)).toEqual(bucketNames(viaStatic));
    expect(bucketNames(viaAggregate)).toEqual(bucketNames(viaStatic));
  }, 20_000);

  it("waits for an absent bucket with waitUntilBucketNotExists like the static client", async () => {
    const viaStatic = await staticS3.waitUntilBucketNotExists({ ...waiterConfig, client: staticClient }, { Bucket });
    const viaDynamic = await dynamic.waitUntilBucketNotExists({ ...waiterConfig, client: dynamicClient }, { Bucket });
    const viaStaticAggregate = await staticClient.waitUntilBucketNotExists({ Bucket }, waiterConfig);
    const viaAggregate = await dynamicClient.waitUntilBucketNotExists({ Bucket }, waiterConfig);

    expect(viaStatic.state).toBe("SUCCESS");
    expect(viaDynamic.state).toBe(viaStatic.state);
    expect(viaStaticAggregate.state).toBe(viaStatic.state);
    expect(viaAggregate.state).toBe(viaStatic.state);
  }, 20_000);
});

/**
 * Collects at most two pages or items so that the test stays fast in accounts with many resources.
 */
async function take<T>(pages: AsyncIterable<T>): Promise<T[]> {
  const collected: T[] = [];
  for await (const page of pages) {
    collected.push(page);
    if (collected.length === 2) {
      break;
    }
  }
  return collected;
}

function expectSameSignatures(
  dynamicExports: Record<string, any>,
  staticExports: Record<string, any>,
  dynamicClient: Record<string, any>,
  staticClient: Record<string, any>,
  names: string[]
) {
  for (const name of names) {
    expect(typeof dynamicExports[name], name).toBe("function");
    expect(dynamicExports[name].length, name).toBe(staticExports[name].length);
    expect(typeof dynamicClient[name], name).toBe("function");
    expect(dynamicClient[name].length, name).toBe(staticClient[name].length);
  }
}
