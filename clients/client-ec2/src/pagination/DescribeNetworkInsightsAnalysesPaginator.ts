// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNetworkInsightsAnalysesCommand,
  DescribeNetworkInsightsAnalysesCommandInput,
  DescribeNetworkInsightsAnalysesCommandOutput,
} from "../commands/DescribeNetworkInsightsAnalysesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNetworkInsightsAnalyses: (
  config: EC2PaginationConfiguration,
  input: DescribeNetworkInsightsAnalysesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNetworkInsightsAnalysesCommandOutput, NonNullable<DescribeNetworkInsightsAnalysesCommandOutput["NetworkInsightsAnalyses"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeNetworkInsightsAnalysesCommandInput,
  DescribeNetworkInsightsAnalysesCommandOutput,
  NonNullable<DescribeNetworkInsightsAnalysesCommandOutput["NetworkInsightsAnalyses"]>[number]
>(EC2Client, DescribeNetworkInsightsAnalysesCommand, "NextToken", "NextToken", "MaxResults", "NetworkInsightsAnalyses");
