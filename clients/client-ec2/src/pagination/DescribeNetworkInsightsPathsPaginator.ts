// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNetworkInsightsPathsCommand,
  DescribeNetworkInsightsPathsCommandInput,
  DescribeNetworkInsightsPathsCommandOutput,
} from "../commands/DescribeNetworkInsightsPathsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNetworkInsightsPaths: (
  config: EC2PaginationConfiguration,
  input: DescribeNetworkInsightsPathsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNetworkInsightsPathsCommandOutput, NonNullable<DescribeNetworkInsightsPathsCommandOutput["NetworkInsightsPaths"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeNetworkInsightsPathsCommandInput,
  DescribeNetworkInsightsPathsCommandOutput,
  NonNullable<DescribeNetworkInsightsPathsCommandOutput["NetworkInsightsPaths"]>[number]
>(EC2Client, DescribeNetworkInsightsPathsCommand, "NextToken", "NextToken", "MaxResults", "NetworkInsightsPaths");
