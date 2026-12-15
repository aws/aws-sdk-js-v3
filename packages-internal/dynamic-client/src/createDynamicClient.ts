import { createAggregatedClient } from "@smithy/core/client";
import type { RuntimeTypecheckOptions } from "@smithy/typecheck";
import type { MetadataBearer } from "@smithy/types";
import { hasOwn } from "@aws-sdk/core/util";

import { ModelIndex, parseShapeId } from "./ast/ModelIndex";
import type { SmithyAst } from "./ast/types";
import {
  buildClient,
  type DynamicAggregatedClientConstructor,
  type LoadedCustomizationTable,
} from "./client/buildClient";
import { buildCommands } from "./command/buildCommands";
import { ModelQueries } from "./customizations/ModelQueries";
import { selectCustomizations } from "./customizations/registry";
import { buildPaginators } from "./pagination/buildPaginators";
import { defaultProtocolCandidatesFor } from "./protocol/defaultProtocols";
import { candidatesFromConstructors, selectProtocol } from "./protocol/selectProtocol";
import type { ClientProtocolCtor } from "./protocol/types";
import { SchemaBuilder } from "./schema/SchemaBuilder";
import { buildWaiters } from "./waiters/buildWaiters";

export type { ClientProtocolCtor };

/**
 * The runtime export surface produced from an AST.
 *
 * @public
 */
export type DynamicClientExports = Record<string, any> & {
  /**
   * @returns the aggregated client constructor, e.g. `DynamoDB` for a DynamoDB
   *   model. Its instances also have one method per operation.
   */
  getClientClass(): DynamicAggregatedClientConstructor;
};

/**
 * @public
 */
export interface DynamicClientOptions {
  /**
   * Candidate client protocol constructors, in caller preference order.
   * Defaults to the AWS protocols, imported on demand.
   */
  protocols?: ClientProtocolCtor[];
  /**
   * Runtime typecheck behavior. Defaults to throwing on input mismatches and
   * warning on output mismatches.
   */
  typecheck?: RuntimeTypecheckOptions;
}

/**
 * The default runtime typecheck behavior: throw on input mismatches.
 *
 * @internal
 */
const DEFAULT_TYPECHECK: RuntimeTypecheckOptions = {
  input: "throw",
  output: "warn",
};

/**
 * Converts a Smithy JSON AST into a runtime schema-based client.
 *
 * The model is scanned synchronously. Imports of the client's customizations
 * (config resolvers and middleware) are deferred to the first `send` or to
 * `client.loadDependencies()`.
 *
 * @param ast - the Smithy JSON AST.
 * @param options - protocol candidates and runtime typecheck behavior.
 *
 * @public
 */
export function createDynamicClient(ast: SmithyAst, options: DynamicClientOptions = {}): DynamicClientExports {
  const { protocols, typecheck = DEFAULT_TYPECHECK } = options;
  const index = new ModelIndex(ast);
  const model = new ModelQueries(index);
  const serviceName = deriveServiceName(index);
  const serviceShapeName = parseShapeId(index.getServiceId()).name;
  const clientName = `${serviceName}Client`;

  const built = new SchemaBuilder(index).build();
  const { candidate, protocolSettings } = selectProtocol(
    index,
    protocols ? candidatesFromConstructors(protocols) : defaultProtocolCandidatesFor(model.sdkId),
    built.errorTypeRegistries
  );

  const selected = selectCustomizations(model, { protocol: candidate, protocolSettings, typecheck });
  const loadedTable: LoadedCustomizationTable = new WeakMap();
  const commands = buildCommands(
    serviceShapeName,
    clientName,
    built.operations,
    model,
    selected.operations,
    loadedTable
  );
  const ClientClass = buildClient({ model, selected, loadedTable, commands, schemas: built.byShapeId });

  // The aggregated client is a subclass that exposes operation methods directly
  // (e.g. `client.listTables({})` instead of `client.send(new ListTablesCommand({}))`).
  // It mirrors the non-modular interface (e.g. `DynamoDB` vs `DynamoDBClient`).
  const AggregatedClass = class extends (ClientClass as any) {
    public async call(
      operation: string,
      input?: Record<string, any>,
      options?: Record<string, any>
    ): Promise<MetadataBearer & Record<string, any>> {
      const method = operation.charAt(0).toLowerCase() + operation.slice(1);
      if (typeof (this as any)[method] !== "function") {
        throw new Error(`@aws-sdk/dynamic-client - ${clientName} has no operation ${operation}.`);
      }
      return (this as any)[method](input, options);
    }
  };
  const paginators = buildPaginators(model, commands, ClientClass as any);
  const waiters = buildWaiters(model, commands);
  createAggregatedClient(commands, AggregatedClass as any, { paginators, waiters });

  const exports = {
    [clientName]: ClientClass,
    [serviceName]: AggregatedClass,
  } as DynamicClientExports;
  // Not enumerable, so that the keys match a generated client package's exports.
  Object.defineProperty(exports, "getClientClass", {
    value: () => AggregatedClass as unknown as DynamicAggregatedClientConstructor,
  });
  for (const commandName in commands) {
    if (!hasOwn(commands, commandName)) {
      continue;
    }
    exports[commandName] = commands[commandName];
  }
  Object.assign(exports, paginators, waiters);
  for (const schemaSymbol in built.schemas) {
    if (!hasOwn(built.schemas, schemaSymbol)) {
      continue;
    }
    exports[schemaSymbol] = built.schemas[schemaSymbol];
  }
  for (const operationSymbol in built.operations) {
    if (!hasOwn(built.operations, operationSymbol)) {
      continue;
    }
    exports[operationSymbol] = built.operations[operationSymbol];
  }
  // Export synthesized error classes (base + one per modeled error), keyed by
  // class name, mirroring a code-generated client's error class exports.
  for (const errorClassName in built.errorClasses) {
    if (!hasOwn(built.errorClasses, errorClassName)) {
      continue;
    }
    exports[errorClassName] = built.errorClasses[errorClassName];
  }

  return exports;
}

/**
 * Derives the service name used for client/command naming.
 *
 * @internal
 */
function deriveServiceName(index: ModelIndex): string {
  const service = index.getService();
  const awsServiceTrait = service?.traits?.["aws.api#service"] as { sdkId?: string } | undefined;
  if (awsServiceTrait?.sdkId) {
    return awsServiceTrait.sdkId
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");
  }
  return parseShapeId(index.getServiceId()).name;
}
