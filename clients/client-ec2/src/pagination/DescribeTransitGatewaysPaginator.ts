// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewaysCommand,
  DescribeTransitGatewaysCommandInput,
  DescribeTransitGatewaysCommandOutput,
} from "../commands/DescribeTransitGatewaysCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGateways: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewaysCommandOutput, NonNullable<DescribeTransitGatewaysCommandOutput["TransitGateways"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewaysCommandInput,
  DescribeTransitGatewaysCommandOutput,
  NonNullable<DescribeTransitGatewaysCommandOutput["TransitGateways"]>[number]
>(EC2Client, DescribeTransitGatewaysCommand, "NextToken", "NextToken", "MaxResults", "TransitGateways");
