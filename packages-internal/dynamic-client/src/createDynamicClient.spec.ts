import { SmithyRpcV2CborProtocol } from "@smithy/core/cbor";
import { TypeRegistry } from "@smithy/core/schema";
import { afterEach, describe, expect, test as it } from "vitest";

import { createDynamicClient } from "./createDynamicClient";
import { rpcv2CborAst } from "./schema/rpcv2CborAst.fixture";

describe("createDynamicClient", () => {
  afterEach(() => {
    for (const registry of TypeRegistry["registries"].values()) {
      registry.clear();
    }
    TypeRegistry["registries"].clear();
  });

  it("exports the client class keyed by <Service>Client", () => {
    const exports = createDynamicClient(rpcv2CborAst);
    expect(typeof exports["RpcV2ProtocolClient"]).toBe("function");
  });

  it("exports one <Op>Command constructor per operation", () => {
    const exports = createDynamicClient(rpcv2CborAst);
    const commandNames = Object.keys(exports).filter((k) => k.endsWith("Command"));
    expect(commandNames.sort()).toEqual(
      [
        "EmptyInputOutputCommand",
        "SimpleScalarPropertiesCommand",
        "RecursiveShapesCommand",
        "RpcV2CborListsCommand",
        "RpcV2CborSparseMapsCommand",
        "GreetingWithErrorsCommand",
      ].sort()
    );
  });

  it("exports named shape schemas as <Shape>$ symbols", () => {
    const exports = createDynamicClient(rpcv2CborAst);
    for (const symbol of [
      "EmptyStructure$",
      "SimpleScalarStructure$",
      "RecursiveShapesInputOutputNested1$",
      "StructureList$",
      "SparseStringMap$",
      "InvalidGreeting$",
      "EmptyInputOutput$",
    ]) {
      expect(exports[symbol], symbol).toBeDefined();
    }
  });

  it("exports modeled error classes and the service base exception, mirroring a generated client", () => {
    const exports = createDynamicClient(rpcv2CborAst);

    const base = exports["RpcV2ProtocolServiceException"];
    expect(typeof base).toBe("function");

    for (const errorName of ["InvalidGreeting", "ComplexError"]) {
      const ErrorClass = exports[errorName];
      expect(typeof ErrorClass, errorName).toBe("function");
      const instance = new ErrorClass({ $metadata: {} });
      // Reports its modeled identity, not the generic base name.
      expect(instance.name).toBe(errorName);
      expect(instance.$fault).toBe("client");
      // Extends the service base exception.
      expect(instance instanceof base).toBe(true);
    }
  });

  it("exports an aggregated client with lowercased operation methods", () => {
    const exports = createDynamicClient(rpcv2CborAst);
    const AggregatedClass = exports["RpcV2Protocol"] as any;
    expect(AggregatedClass).toBeDefined();
    expect(typeof AggregatedClass.prototype.emptyInputOutput).toBe("function");
    expect(typeof AggregatedClass.prototype.greetingWithErrors).toBe("function");
  });

  it("returns the aggregated client constructor from getClientClass", async () => {
    const exports = createDynamicClient(rpcv2CborAst);
    const Client = exports.getClientClass();
    expect(Client).toBe(exports["RpcV2Protocol"]);
    expect(Object.keys(exports)).not.toContain("getClientClass");
    const client = new Client({
      region: "us-east-1",
      endpoint: "https://example.com",
      requestHandler: { handle: async () => ({ response: {} }), destroy() {} },
    });
    await client.loadDependencies();
    expect(typeof (client as any).emptyInputOutput).toBe("function");
  });

  it("calls an operation method by operation name", async () => {
    const exports = createDynamicClient(rpcv2CborAst);
    const client = new (exports.getClientClass())({
      region: "us-east-1",
      endpoint: "https://example.com",
      requestHandler: { handle: async () => ({ response: {} }), destroy() {} },
    });
    const calls: unknown[][] = [];
    (client as any).emptyInputOutput = (...args: unknown[]) => (calls.push(args), Promise.resolve("output"));
    await expect(client.call("EmptyInputOutput", { a: 1 }, { b: 2 })).resolves.toBe("output");
    expect(calls).toEqual([[{ a: 1 }, { b: 2 }]]);
    await expect(client.call("NoSuchOperation")).rejects.toThrow(/has no operation NoSuchOperation/);
  });

  it("does not attach aggregated methods to the bare-bones client", () => {
    const exports = createDynamicClient(rpcv2CborAst);
    const ClientClass = exports["RpcV2ProtocolClient"] as any;
    expect(ClientClass.prototype.emptyInputOutput).toBeUndefined();
  });

  it("constructs a working client instance with a command", async () => {
    const exports = createDynamicClient(rpcv2CborAst);
    const ClientClass = exports["RpcV2ProtocolClient"] as any;
    const CommandClass = exports["EmptyInputOutputCommand"] as any;
    const client = new ClientClass({
      region: "us-east-1",
      endpoint: "https://example.com",
      requestHandler: { handle: async () => ({ response: {} }), destroy() {} },
    });
    const command = new CommandClass({});
    await client.loadDependencies();
    expect(client.config.protocol.constructor.name).toMatch(/SmithyRpcV2CborProtocol$/);
    expect(command.schema[2]).toBe("EmptyInputOutput");
  });

  for (const awsService of [false, true]) {
    it(`resolves a configured endpoint for a model without an endpoint trait (aws.api#service: ${awsService})`, async () => {
      const ast = structuredClone(rpcv2CborAst) as any;
      const service = ast.shapes["smithy.protocoltests.rpcv2Cbor#RpcV2Protocol"];
      delete service.traits["smithy.rules#endpointRuleSet"];
      if (awsService) {
        service.traits["aws.api#service"] = { sdkId: "RpcV2Protocol", endpointPrefix: "rpcv2" };
      }
      const hostnames: string[] = [];
      const { RpcV2ProtocolClient, EmptyInputOutputCommand } = createDynamicClient(ast);
      const client = new RpcV2ProtocolClient({
        region: "us-east-1",
        endpoint: "https://example.com",
        credentials: { accessKeyId: "a", secretAccessKey: "b" },
        requestHandler: {
          handle: async (request: any) => {
            hostnames.push(request.hostname);
            throw new Error("request sent");
          },
          destroy() {},
        },
      });
      await expect(client.send(new EmptyInputOutputCommand({}))).rejects.toThrow("request sent");
      expect(hostnames).toEqual(["example.com"]);
    });
  }

  it("throws for an unsupported protocol", () => {
    class OtherProtocol {
      public getShapeId(): string {
        return "aws.protocols#restJson1";
      }
    }
    expect(() => createDynamicClient(rpcv2CborAst, { protocols: [OtherProtocol as any] })).toThrow(
      /none of the candidate protocols/
    );
  });
});
