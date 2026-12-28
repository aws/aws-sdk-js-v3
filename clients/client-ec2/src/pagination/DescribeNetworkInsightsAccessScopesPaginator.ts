// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNetworkInsightsAccessScopesCommand,
  DescribeNetworkInsightsAccessScopesCommandInput,
  DescribeNetworkInsightsAccessScopesCommandOutput,
} from "../commands/DescribeNetworkInsightsAccessScopesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNetworkInsightsAccessScopes: (
  config: EC2PaginationConfiguration,
  input: DescribeNetworkInsightsAccessScopesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNetworkInsightsAccessScopesCommandOutput, NonNullable<DescribeNetworkInsightsAccessScopesCommandOutput["NetworkInsightsAccessScopes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeNetworkInsightsAccessScopesCommandInput,
  DescribeNetworkInsightsAccessScopesCommandOutput,
  NonNullable<DescribeNetworkInsightsAccessScopesCommandOutput["NetworkInsightsAccessScopes"]>[number]
>(EC2Client, DescribeNetworkInsightsAccessScopesCommand, "NextToken", "NextToken", "MaxResults", "NetworkInsightsAccessScopes");
