// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSpotPriceHistoryCommand,
  DescribeSpotPriceHistoryCommandInput,
  DescribeSpotPriceHistoryCommandOutput,
} from "../commands/DescribeSpotPriceHistoryCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSpotPriceHistory: (
  config: EC2PaginationConfiguration,
  input: DescribeSpotPriceHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSpotPriceHistoryCommandOutput, NonNullable<DescribeSpotPriceHistoryCommandOutput["SpotPriceHistory"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSpotPriceHistoryCommandInput,
  DescribeSpotPriceHistoryCommandOutput,
  NonNullable<DescribeSpotPriceHistoryCommandOutput["SpotPriceHistory"]>[number]
>(EC2Client, DescribeSpotPriceHistoryCommand, "NextToken", "NextToken", "MaxResults", "SpotPriceHistory");
