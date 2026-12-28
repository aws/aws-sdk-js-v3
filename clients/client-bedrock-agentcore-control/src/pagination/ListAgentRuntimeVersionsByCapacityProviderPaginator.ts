// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListAgentRuntimeVersionsByCapacityProviderCommand,
  ListAgentRuntimeVersionsByCapacityProviderCommandInput,
  ListAgentRuntimeVersionsByCapacityProviderCommandOutput,
} from "../commands/ListAgentRuntimeVersionsByCapacityProviderCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentRuntimeVersionsByCapacityProvider: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListAgentRuntimeVersionsByCapacityProviderCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentRuntimeVersionsByCapacityProviderCommandOutput, NonNullable<ListAgentRuntimeVersionsByCapacityProviderCommandOutput["agentRuntimes"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListAgentRuntimeVersionsByCapacityProviderCommandInput,
  ListAgentRuntimeVersionsByCapacityProviderCommandOutput,
  NonNullable<ListAgentRuntimeVersionsByCapacityProviderCommandOutput["agentRuntimes"]>[number]
>(BedrockAgentCoreControlClient, ListAgentRuntimeVersionsByCapacityProviderCommand, "nextToken", "nextToken", "maxResults", "agentRuntimes");
