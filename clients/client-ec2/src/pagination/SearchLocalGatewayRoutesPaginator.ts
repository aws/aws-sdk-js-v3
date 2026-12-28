// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchLocalGatewayRoutesCommand,
  SearchLocalGatewayRoutesCommandInput,
  SearchLocalGatewayRoutesCommandOutput,
} from "../commands/SearchLocalGatewayRoutesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchLocalGatewayRoutes: (
  config: EC2PaginationConfiguration,
  input: SearchLocalGatewayRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchLocalGatewayRoutesCommandOutput, NonNullable<SearchLocalGatewayRoutesCommandOutput["Routes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  SearchLocalGatewayRoutesCommandInput,
  SearchLocalGatewayRoutesCommandOutput,
  NonNullable<SearchLocalGatewayRoutesCommandOutput["Routes"]>[number]
>(EC2Client, SearchLocalGatewayRoutesCommand, "NextToken", "NextToken", "MaxResults", "Routes");
