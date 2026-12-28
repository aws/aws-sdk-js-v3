// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSpotFleetRequestsCommand,
  DescribeSpotFleetRequestsCommandInput,
  DescribeSpotFleetRequestsCommandOutput,
} from "../commands/DescribeSpotFleetRequestsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSpotFleetRequests: (
  config: EC2PaginationConfiguration,
  input: DescribeSpotFleetRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSpotFleetRequestsCommandOutput, NonNullable<DescribeSpotFleetRequestsCommandOutput["SpotFleetRequestConfigs"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSpotFleetRequestsCommandInput,
  DescribeSpotFleetRequestsCommandOutput,
  NonNullable<DescribeSpotFleetRequestsCommandOutput["SpotFleetRequestConfigs"]>[number]
>(EC2Client, DescribeSpotFleetRequestsCommand, "NextToken", "NextToken", "MaxResults", "SpotFleetRequestConfigs");
