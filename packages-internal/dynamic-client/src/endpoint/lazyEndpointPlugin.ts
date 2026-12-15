import type { getEndpointPlugin as getEndpointPluginImpl } from "@smithy/core/endpoints";

type GetEndpointPlugin = typeof getEndpointPluginImpl;

/**
 * @internal
 */
let loaded: GetEndpointPlugin | undefined;

/**
 * Called by the endpoint customization once `@smithy/core/endpoints` is imported.
 *
 * @internal
 */
export function setEndpointPlugin(getEndpointPlugin: GetEndpointPlugin): void {
  loaded = getEndpointPlugin;
}

/**
 * Commands resolve their middleware at send time, after the client has loaded
 * its dependencies.
 *
 * @internal
 */
export const getEndpointPlugin = ((config, instructions) => {
  if (!loaded) {
    throw new Error("@aws-sdk/dynamic-client - dependencies are not loaded; await client.loadDependencies().");
  }
  return loaded(config, instructions);
}) as GetEndpointPlugin;
