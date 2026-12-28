// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListCapacityProvidersCommand,
  ListCapacityProvidersCommandInput,
  ListCapacityProvidersCommandOutput,
} from "../commands/ListCapacityProvidersCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCapacityProviders: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListCapacityProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCapacityProvidersCommandOutput, NonNullable<ListCapacityProvidersCommandOutput["capacityProviders"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListCapacityProvidersCommandInput,
  ListCapacityProvidersCommandOutput,
  NonNullable<ListCapacityProvidersCommandOutput["capacityProviders"]>[number]
>(BedrockAgentCoreControlClient, ListCapacityProvidersCommand, "nextToken", "nextToken", "maxResults", "capacityProviders");
