import { SmithyRpcV2CborProtocol } from "@smithy/core/cbor";
import { TypeRegistry } from "@smithy/core/schema";
import { afterEach, describe, expect, test as it, vi } from "vitest";

import { createDynamicClient } from "../createDynamicClient";
import { defaultProtocolCandidates } from "../protocol/defaultProtocols";
import { rpcv2CborAst } from "../schema/rpcv2CborAst.fixture";
import { buildClient } from "./buildClient";
import { ModelIndex } from "../ast/ModelIndex";
import { ModelQueries } from "../customizations/ModelQueries";
import type { CustomizationDefinition } from "../customizations/types";

const stubRequestHandler = {
  handle: async () => ({ response: {} as any }),
  destroy: () => {},
};

const make = (config: Record<string, any> = {}) => {
  const Ctor = createDynamicClient(rpcv2CborAst, { protocols: [SmithyRpcV2CborProtocol as any] })[
    "RpcV2ProtocolClient"
  ] as any;
  return new Ctor({
    requestHandler: stubRequestHandler,
    region: "us-east-1",
    endpoint: "https://localhost",
    ...config,
  });
};

describe("buildClient", () => {
  afterEach(() => {
    for (const registry of TypeRegistry["registries"].values()) {
      registry.clear();
    }
    TypeRegistry["registries"].clear();
  });

  it("applies no customizations before dependencies are loaded", () => {
    const client = make();
    expect(client.middlewareStack.identify()).toEqual([]);
    expect(client.config.protocol).toBeUndefined();
    expect(client.config.base64Decoder).toBeUndefined();
  });

  it("instantiates the protocol from settings on load", async () => {
    const client = make();
    await client.loadDependencies();
    expect(client.config.protocol).toBeInstanceOf(SmithyRpcV2CborProtocol);
  });

  it("applies runtime-config defaults on load", async () => {
    const client = make();
    await client.loadDependencies();
    expect(typeof client.config.base64Decoder).toBe("function");
    expect(typeof client.config.utf8Encoder).toBe("function");
    expect(typeof client.config.urlParser).toBe("function");
    expect(client.config.logger).toBeDefined();
  });

  it("registers the generic middleware stack on load", async () => {
    const client = make();
    await client.loadDependencies();
    const joined = client.middlewareStack.identify().join("\n");
    expect(joined).toContain("serializerMiddleware");
    expect(joined).toContain("deserializerMiddleware");
    expect(joined).toContain("retryMiddleware");
    expect(joined).toContain("httpSigningMiddleware");
    expect(joined).toContain("runtimeTypecheckMiddleware");
  });

  it("preserves caller-supplied config over defaults", async () => {
    const customLogger = { debug() {}, info() {}, warn() {}, error() {} };
    const client = make({ logger: customLogger });
    await client.loadDependencies();
    expect(client.config.logger).toBe(customLogger);
  });

  it("uses the endpoint provided by the caller", async () => {
    const client = make({ endpoint: "https://example.com" });
    await client.loadDependencies();
    expect(client.config.endpoint).toBeDefined();
  });

  it("loads on the first send", async () => {
    const client = make();
    const Command = createDynamicClient(rpcv2CborAst, { protocols: [SmithyRpcV2CborProtocol as any] })[
      "EmptyInputOutputCommand"
    ];
    expect(client.middlewareStack.identify()).toEqual([]);
    await client.send(new (Command as any)({})).catch(() => {});
    expect(client.middlewareStack.identify().length).toBeGreaterThan(0);
  });

  describe("loadDependencies", () => {
    const build = (load: CustomizationDefinition["load"]) => {
      const model = new ModelQueries(new ModelIndex(rpcv2CborAst));
      return buildClient({
        model,
        selected: {
          load: [{ definition: { id: "fake", load }, client: true, args: undefined }],
          operations: {},
          scopes: [],
        },
        loadedTable: new WeakMap(),
        commands: {},
        schemas: {},
      });
    };
    const fake = () => {
      const resolveConfig = vi.fn((config: Record<string, any>) => ({ ...config, resolved: true }));
      const getPlugin = vi.fn(() => ({ applyToStack: () => {} }));
      const load = vi.fn(async () => ({ resolveConfig, getPlugin }));
      return { Ctor: build(load), load, resolveConfig, getPlugin };
    };

    it("loads once for concurrent and repeated calls", async () => {
      const { Ctor, load, resolveConfig, getPlugin } = fake();
      const client = new Ctor({});
      await Promise.all([client.loadDependencies(), client.loadDependencies()]);
      await client.loadDependencies();
      expect(load).toHaveBeenCalledTimes(1);
      expect(resolveConfig).toHaveBeenCalledTimes(1);
      expect(getPlugin).toHaveBeenCalledTimes(1);
      expect(client.config.resolved).toBe(true);
    });

    it("passes the caller config to resolveConfig", async () => {
      const { Ctor, resolveConfig } = fake();
      const client = new Ctor({ credentials: "x" });
      await client.loadDependencies();
      expect(resolveConfig).toHaveBeenCalledWith(
        expect.objectContaining({ credentials: "x" }),
        expect.objectContaining({ client, userConfig: expect.objectContaining({ credentials: "x" }) })
      );
    });

    it("imports once per class and resolves later clients in the constructor", async () => {
      const { Ctor, load, resolveConfig } = fake();
      const [a, b] = [new Ctor({}), new Ctor({})];
      await Promise.all([a.loadDependencies(), b.loadDependencies()]);
      const c = new Ctor({});
      expect(c.config.resolved).toBe(true);
      expect(load).toHaveBeenCalledTimes(1);
      expect(resolveConfig).toHaveBeenCalledTimes(3);
    });

    it("rejects concurrent calls together after a failed load, then imports again on the next call", async () => {
      const { resolveConfig, getPlugin } = fake();
      const load = vi
        .fn()
        .mockRejectedValueOnce(new Error("chunk failed"))
        .mockResolvedValue({ resolveConfig, getPlugin });
      const client = new (build(load))({});
      await expect(Promise.all([client.loadDependencies(), client.loadDependencies()])).rejects.toThrow(/chunk failed/);
      expect(load).toHaveBeenCalledTimes(1);
      await client.loadDependencies();
      expect(load).toHaveBeenCalledTimes(2);
      expect(client.config.resolved).toBe(true);
    });

    it("rejects send after a failed load, then sends on the next call", async () => {
      const { resolveConfig, getPlugin } = fake();
      const load = vi
        .fn()
        .mockRejectedValueOnce(new Error("chunk failed"))
        .mockResolvedValue({ resolveConfig, getPlugin });
      const client = new (build(load))({});
      const command = {
        resolveMiddleware: () => async () => ({ output: { ok: true } }),
      };
      await expect(client.send(command as any)).rejects.toThrow(/chunk failed/);
      const error = await new Promise((resolve) => client.send(command as any, (err: any) => resolve(err)));
      expect(error).toBeNull();
      await expect(client.send(command as any)).resolves.toEqual({ ok: true });
    });

    it("supports callback-style send before load", async () => {
      const { Ctor } = fake();
      const client = new Ctor({});
      const command = {
        resolveMiddleware: () => async () => ({ output: { ok: true } }),
      };
      const output = await new Promise((resolve, reject) =>
        client.send(command as any, (err: any, out: any) => (err ? reject(err) : resolve(out)))
      );
      expect(output).toEqual({ ok: true });
    });
  });

  describe("default protocol candidates", () => {
    it("declare the shape ID of the constructor they load", async () => {
      for (const candidate of defaultProtocolCandidates) {
        const Ctor = await candidate.load();
        const instance = new Ctor({ defaultNamespace: "" });
        expect(instance.getShapeId()).toBe(candidate.shapeId);
      }
    });
  });
});
