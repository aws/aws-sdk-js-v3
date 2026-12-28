// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewayPolicyTablesCommand,
  DescribeTransitGatewayPolicyTablesCommandInput,
  DescribeTransitGatewayPolicyTablesCommandOutput,
} from "../commands/DescribeTransitGatewayPolicyTablesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGatewayPolicyTables: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewayPolicyTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewayPolicyTablesCommandOutput, NonNullable<DescribeTransitGatewayPolicyTablesCommandOutput["TransitGatewayPolicyTables"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewayPolicyTablesCommandInput,
  DescribeTransitGatewayPolicyTablesCommandOutput,
  NonNullable<DescribeTransitGatewayPolicyTablesCommandOutput["TransitGatewayPolicyTables"]>[number]
>(EC2Client, DescribeTransitGatewayPolicyTablesCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayPolicyTables");
