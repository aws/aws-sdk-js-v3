import { TypeRegistry } from "@smithy/core/schema";
import { afterEach, describe, expect, test as it } from "vitest";

import { createDynamicClient } from "../createDynamicClient";
import { rpcv2CborAst } from "../schema/rpcv2CborAst.fixture";

const OPERATION = "smithy.protocoltests.rpcv2Cbor#SimpleScalarProperties";

function buildWithItems(items: string, operation = "RpcV2CborLists") {
  const ast = structuredClone(rpcv2CborAst) as any;
  ast.shapes["smithy.protocoltests.rpcv2Cbor#" + operation].traits = {
    "smithy.api#paginated": { inputToken: "nextToken", outputToken: "nextToken", items },
  };
  const Aggregated = createDynamicClient(ast).getClientClass();
  return Object.create(Aggregated.prototype);
}

function build() {
  const ast = structuredClone(rpcv2CborAst) as any;
  ast.shapes[OPERATION].traits = {
    "smithy.api#paginated": { inputToken: "stringValue", outputToken: "stringValue", pageSize: "byteValue" },
    "smithy.waiters#waitable": {
      Projected: {
        acceptors: [
          {
            state: "success",
            matcher: { output: { path: "items[].status", expected: "ok", comparator: "allStringEquals" } },
          },
        ],
        minDelay: 1,
        maxDelay: 1,
      },
      Sliced: {
        acceptors: [
          {
            state: "success",
            matcher: { output: { path: "items[0:1].status", expected: "ok", comparator: "allStringEquals" } },
          },
        ],
      },
      Done: {
        acceptors: [
          {
            state: "failure",
            matcher: { output: { path: "stringValue", expected: "bad", comparator: "stringEquals" } },
          },
          {
            state: "success",
            matcher: { output: { path: "stringValue", expected: "ok", comparator: "stringEquals" } },
          },
          { state: "retry", matcher: { errorType: "Transient" } },
        ],
        minDelay: 1,
        maxDelay: 1,
      },
    },
  };
  const exports = createDynamicClient(ast);
  const Aggregated = exports.getClientClass();
  const client = Object.create(Aggregated.prototype);
  return { exports, client };
}

describe("paginators and waiters", () => {
  afterEach(() => {
    for (const registry of TypeRegistry["registries"].values()) {
      registry.clear();
    }
    TypeRegistry["registries"].clear();
  });

  it("exports them and installs them on the aggregated client", () => {
    const { exports, client } = build();
    expect(typeof exports.paginateSimpleScalarProperties).toBe("function");
    expect(typeof exports.waitUntilDone).toBe("function");
    expect(typeof client.paginateSimpleScalarProperties).toBe("function");
    expect(typeof client.waitUntilDone).toBe("function");
  });

  it("does not create a paginator for an operation without the trait", () => {
    const { exports } = build();
    expect(Object.keys(exports).filter((k) => k.startsWith("paginate"))).toEqual(["paginateSimpleScalarProperties"]);
  });

  it("paginates until the output token is absent", async () => {
    const { client } = build();
    const inputs: any[] = [];
    client.send = async (command: any) => {
      inputs.push({ ...command.input });
      return { $metadata: {}, stringValue: inputs.length < 3 ? `t${inputs.length}` : undefined };
    };
    const pages: any[] = [];
    for await (const page of client.paginateSimpleScalarProperties({}, { pageSize: 5 })) {
      pages.push(page);
    }
    expect(pages.length).toBe(3);
    expect(inputs.map((i) => i.stringValue)).toEqual([undefined, "t1", "t2"]);
    expect(inputs.map((i) => i.byteValue)).toEqual([5, 5, 5]);
  });

  it("resolves on a success acceptor", async () => {
    const { client } = build();
    client.send = async () => ({ $metadata: {}, stringValue: "ok" });
    const result = await client.waitUntilDone({}, { maxWaitTime: 5 });
    expect(result.state).toBe("SUCCESS");
  });

  it("retries on a matched error type and then succeeds", async () => {
    const { client } = build();
    let calls = 0;
    client.send = async () => {
      if (++calls === 1) {
        throw Object.assign(new Error("x"), { name: "Transient" });
      }
      return { $metadata: {}, stringValue: "ok" };
    };
    const result = await client.waitUntilDone({}, { maxWaitTime: 10 });
    expect(calls).toBe(2);
    expect(result.state).toBe("SUCCESS");
  });

  it("throws on a failure acceptor", async () => {
    const { client } = build();
    client.send = async () => ({ $metadata: {}, stringValue: "bad" });
    await expect(client.waitUntilDone({}, { maxWaitTime: 5 })).rejects.toThrow(/"state":"FAILURE"/);
  });

  it("evaluates a projected path with the JMESPath interpreter", async () => {
    const { client } = build();
    client.send = async () => ({ $metadata: {}, items: [{ status: "ok" }, { status: "ok" }] });
    const result = await client.waitUntilProjected({}, { maxWaitTime: 5 });
    expect(result.state).toBe("SUCCESS");
  });

  it("throws before polling when a waiter path has unsupported JMESPath syntax", async () => {
    const { client } = build();
    let calls = 0;
    client.send = async () => {
      calls++;
      return { $metadata: {} };
    };
    await expect(client.waitUntilSliced({}, { maxWaitTime: 5 })).rejects.toThrow(
      "@aws-sdk/dynamic-client - waiter Sliced has an unsupported JMESPath expression: items[0:1].status"
    );
    expect(calls).toBe(0);
  });

  it("yields list items with items() after the pages are requested lazily", async () => {
    const client = buildWithItems("stringList");
    const tokens: unknown[] = [];
    client.send = async (command: any) => {
      tokens.push(command.input.nextToken);
      return tokens.length === 1
        ? { $metadata: {}, nextToken: "t", stringList: ["a", "b"] }
        : { $metadata: {}, stringList: ["c"] };
    };
    const paginator = client.paginateRpcV2CborLists({}, {});
    expect(tokens).toEqual([]);
    const items: unknown[] = [];
    for await (const item of paginator.items()) {
      items.push(item);
    }
    expect(items).toEqual(["a", "b", "c"]);
    expect(tokens).toEqual([undefined, "t"]);
  });

  it("yields map entries with items()", async () => {
    const client = buildWithItems("sparseStringMap", "RpcV2CborSparseMaps");
    client.send = async () => ({ $metadata: {}, sparseStringMap: { k: "v", n: null } });
    const items: unknown[] = [];
    for await (const item of client.paginateRpcV2CborSparseMaps({}, {}).items()) {
      items.push(item);
    }
    expect(items).toEqual([
      ["k", "v"],
      ["n", null],
    ]);
  });

  it("advances one iteration for pages and items", async () => {
    const client = buildWithItems("stringList");
    let calls = 0;
    client.send = async () => ({ $metadata: {}, nextToken: ++calls < 3 ? "t" : undefined, stringList: [calls] });
    const paginator = client.paginateRpcV2CborLists({}, {});
    const first = await paginator[Symbol.asyncIterator]().next();
    expect(first.value.stringList).toEqual([1]);
    const rest: unknown[] = [];
    for await (const item of paginator.items()) {
      rest.push(item);
    }
    expect(calls).toBe(3);
    expect(rest).toEqual([2, 3]);
  });

  it("has no items() when the paginated trait has no items member", () => {
    const { client } = build();
    expect(client.paginateSimpleScalarProperties({}, {}).items).toBeUndefined();
  });
});
