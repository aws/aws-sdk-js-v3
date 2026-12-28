// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListAgentRuntimeEndpointsCommand,
  ListAgentRuntimeEndpointsCommandInput,
  ListAgentRuntimeEndpointsCommandOutput,
} from "../commands/ListAgentRuntimeEndpointsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentRuntimeEndpoints: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListAgentRuntimeEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentRuntimeEndpointsCommandOutput, NonNullable<ListAgentRuntimeEndpointsCommandOutput["runtimeEndpoints"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListAgentRuntimeEndpointsCommandInput,
  ListAgentRuntimeEndpointsCommandOutput,
  NonNullable<ListAgentRuntimeEndpointsCommandOutput["runtimeEndpoints"]>[number]
>(BedrockAgentCoreControlClient, ListAgentRuntimeEndpointsCommand, "nextToken", "nextToken", "maxResults", "runtimeEndpoints");
