import { makeBuilder } from "@smithy/core/client";
import type { Pluggable, StaticOperationSchema } from "@smithy/types";

import type { LoadedCustomizationTable } from "../client/buildClient";
import type { ModelQueries } from "../customizations/ModelQueries";
import type { SelectedCustomizations } from "../customizations/types";
import { commonEndpointParams, operationEndpointParams } from "../endpoint/endpointParameters";
import { getEndpointPlugin } from "../endpoint/lazyEndpointPlugin";

/**
 * Builds a `<OperationName>Command` constructor for every operation, using the
 * shared `@smithy/core` command factory so that the resulting commands are
 * indistinguishable from code-generated commands at runtime.
 *
 * @param serviceName - the service shape name (e.g. `RpcV2Protocol`).
 * @param clientName - the SDK client name (e.g. `RpcV2ProtocolClient`).
 * @param operationSchemas - operation static schemas keyed by `<OpName>$`.
 * @param model - model queries, for endpoint parameter instructions.
 * @param operationCustomizations - operation plugins selected from the model.
 * @param loadedTable - loaded customizations by resolved client config.
 *
 * @returns a map of `<OperationName>Command` to command constructor.
 *
 * @internal
 */
export function buildCommands(
  serviceName: string,
  clientName: string,
  operationSchemas: Record<string, StaticOperationSchema>,
  model: ModelQueries,
  operationCustomizations: SelectedCustomizations["operations"],
  loadedTable: LoadedCustomizationTable
): Record<string, new (input: any) => any> {
  const command = makeBuilder<any, any, any>(commonEndpointParams(model), serviceName, clientName, getEndpointPlugin);
  const commands: Record<string, new (input: any) => any> = {};

  for (const operation of model.operations) {
    const schema = operationSchemas[operation.name + "$"];
    if (!schema) {
      continue;
    }
    const entries = operationCustomizations[operation.name] ?? [];
    const plugins = (Command: any, clientStack: any, config: any, options: any): Pluggable<any, any>[] => {
      if (entries.length === 0) {
        return [];
      }
      const loaded = loadedTable.get(config);
      if (!loaded) {
        throw new Error("@aws-sdk/dynamic-client - dependencies are not loaded; await client.loadDependencies().");
      }
      return entries.flatMap(({ id, args }) =>
        loaded.get(id)!.getOperationPlugins!(config, args, { Command, clientStack, options })
      );
    };
    commands[operation.name + "Command"] = command(
      operationEndpointParams(model, operation),
      plugins,
      operation.name,
      schema
    ) as new (input: any) => any;
  }

  return commands;
}
