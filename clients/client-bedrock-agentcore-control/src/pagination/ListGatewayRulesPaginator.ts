// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListGatewayRulesCommand,
  ListGatewayRulesCommandInput,
  ListGatewayRulesCommandOutput,
} from "../commands/ListGatewayRulesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGatewayRules: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListGatewayRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewayRulesCommandOutput, NonNullable<ListGatewayRulesCommandOutput["gatewayRules"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListGatewayRulesCommandInput,
  ListGatewayRulesCommandOutput,
  NonNullable<ListGatewayRulesCommandOutput["gatewayRules"]>[number]
>(BedrockAgentCoreControlClient, ListGatewayRulesCommand, "nextToken", "nextToken", "maxResults", "gatewayRules");
