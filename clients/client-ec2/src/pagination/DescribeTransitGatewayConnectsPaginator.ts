// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewayConnectsCommand,
  DescribeTransitGatewayConnectsCommandInput,
  DescribeTransitGatewayConnectsCommandOutput,
} from "../commands/DescribeTransitGatewayConnectsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGatewayConnects: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewayConnectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewayConnectsCommandOutput, NonNullable<DescribeTransitGatewayConnectsCommandOutput["TransitGatewayConnects"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewayConnectsCommandInput,
  DescribeTransitGatewayConnectsCommandOutput,
  NonNullable<DescribeTransitGatewayConnectsCommandOutput["TransitGatewayConnects"]>[number]
>(EC2Client, DescribeTransitGatewayConnectsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayConnects");
