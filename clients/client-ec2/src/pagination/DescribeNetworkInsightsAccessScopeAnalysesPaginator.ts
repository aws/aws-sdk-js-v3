// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNetworkInsightsAccessScopeAnalysesCommand,
  DescribeNetworkInsightsAccessScopeAnalysesCommandInput,
  DescribeNetworkInsightsAccessScopeAnalysesCommandOutput,
} from "../commands/DescribeNetworkInsightsAccessScopeAnalysesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNetworkInsightsAccessScopeAnalyses: (
  config: EC2PaginationConfiguration,
  input: DescribeNetworkInsightsAccessScopeAnalysesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNetworkInsightsAccessScopeAnalysesCommandOutput, NonNullable<DescribeNetworkInsightsAccessScopeAnalysesCommandOutput["NetworkInsightsAccessScopeAnalyses"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeNetworkInsightsAccessScopeAnalysesCommandInput,
  DescribeNetworkInsightsAccessScopeAnalysesCommandOutput,
  NonNullable<DescribeNetworkInsightsAccessScopeAnalysesCommandOutput["NetworkInsightsAccessScopeAnalyses"]>[number]
>(EC2Client, DescribeNetworkInsightsAccessScopeAnalysesCommand, "NextToken", "NextToken", "MaxResults", "NetworkInsightsAccessScopeAnalyses");
