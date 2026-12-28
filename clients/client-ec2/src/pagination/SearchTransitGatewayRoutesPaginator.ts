// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchTransitGatewayRoutesCommand,
  SearchTransitGatewayRoutesCommandInput,
  SearchTransitGatewayRoutesCommandOutput,
} from "../commands/SearchTransitGatewayRoutesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchTransitGatewayRoutes: (
  config: EC2PaginationConfiguration,
  input: SearchTransitGatewayRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchTransitGatewayRoutesCommandOutput, NonNullable<SearchTransitGatewayRoutesCommandOutput["Routes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  SearchTransitGatewayRoutesCommandInput,
  SearchTransitGatewayRoutesCommandOutput,
  NonNullable<SearchTransitGatewayRoutesCommandOutput["Routes"]>[number]
>(EC2Client, SearchTransitGatewayRoutesCommand, "NextToken", "NextToken", "MaxResults", "Routes");
