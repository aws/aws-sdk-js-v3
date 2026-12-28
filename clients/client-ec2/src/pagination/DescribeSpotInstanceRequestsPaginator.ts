// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSpotInstanceRequestsCommand,
  DescribeSpotInstanceRequestsCommandInput,
  DescribeSpotInstanceRequestsCommandOutput,
} from "../commands/DescribeSpotInstanceRequestsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSpotInstanceRequests: (
  config: EC2PaginationConfiguration,
  input: DescribeSpotInstanceRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSpotInstanceRequestsCommandOutput, NonNullable<DescribeSpotInstanceRequestsCommandOutput["SpotInstanceRequests"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSpotInstanceRequestsCommandInput,
  DescribeSpotInstanceRequestsCommandOutput,
  NonNullable<DescribeSpotInstanceRequestsCommandOutput["SpotInstanceRequests"]>[number]
>(EC2Client, DescribeSpotInstanceRequestsCommand, "NextToken", "NextToken", "MaxResults", "SpotInstanceRequests");
