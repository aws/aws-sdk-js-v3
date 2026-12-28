// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApiGatewayV2Client } from "../ApiGatewayV2Client";
import {
  ListRoutingRulesCommand,
  ListRoutingRulesCommandInput,
  ListRoutingRulesCommandOutput,
} from "../commands/ListRoutingRulesCommand";
import type { ApiGatewayV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoutingRules: (
  config: ApiGatewayV2PaginationConfiguration,
  input: ListRoutingRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoutingRulesCommandOutput, NonNullable<ListRoutingRulesCommandOutput["RoutingRules"]>[number]> = createPaginator<
  ApiGatewayV2PaginationConfiguration,
  ListRoutingRulesCommandInput,
  ListRoutingRulesCommandOutput,
  NonNullable<ListRoutingRulesCommandOutput["RoutingRules"]>[number]
>(ApiGatewayV2Client, ListRoutingRulesCommand, "NextToken", "NextToken", "MaxResults", "RoutingRules");
