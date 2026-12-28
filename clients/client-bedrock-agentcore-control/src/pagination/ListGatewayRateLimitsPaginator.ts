// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListGatewayRateLimitsCommand,
  ListGatewayRateLimitsCommandInput,
  ListGatewayRateLimitsCommandOutput,
} from "../commands/ListGatewayRateLimitsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGatewayRateLimits: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListGatewayRateLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewayRateLimitsCommandOutput, NonNullable<ListGatewayRateLimitsCommandOutput["rateLimits"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListGatewayRateLimitsCommandInput,
  ListGatewayRateLimitsCommandOutput,
  NonNullable<ListGatewayRateLimitsCommandOutput["rateLimits"]>[number]
>(BedrockAgentCoreControlClient, ListGatewayRateLimitsCommand, "nextToken", "nextToken", "maxResults", "rateLimits");
