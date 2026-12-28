// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVerifiedAccessEndpointsCommand,
  DescribeVerifiedAccessEndpointsCommandInput,
  DescribeVerifiedAccessEndpointsCommandOutput,
} from "../commands/DescribeVerifiedAccessEndpointsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVerifiedAccessEndpoints: (
  config: EC2PaginationConfiguration,
  input: DescribeVerifiedAccessEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVerifiedAccessEndpointsCommandOutput, NonNullable<DescribeVerifiedAccessEndpointsCommandOutput["VerifiedAccessEndpoints"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVerifiedAccessEndpointsCommandInput,
  DescribeVerifiedAccessEndpointsCommandOutput,
  NonNullable<DescribeVerifiedAccessEndpointsCommandOutput["VerifiedAccessEndpoints"]>[number]
>(EC2Client, DescribeVerifiedAccessEndpointsCommand, "NextToken", "NextToken", "MaxResults", "VerifiedAccessEndpoints");
