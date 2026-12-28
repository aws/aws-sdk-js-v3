// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNatGatewaysCommand,
  DescribeNatGatewaysCommandInput,
  DescribeNatGatewaysCommandOutput,
} from "../commands/DescribeNatGatewaysCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNatGateways: (
  config: EC2PaginationConfiguration,
  input: DescribeNatGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNatGatewaysCommandOutput, NonNullable<DescribeNatGatewaysCommandOutput["NatGateways"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeNatGatewaysCommandInput,
  DescribeNatGatewaysCommandOutput,
  NonNullable<DescribeNatGatewaysCommandOutput["NatGateways"]>[number]
>(EC2Client, DescribeNatGatewaysCommand, "NextToken", "NextToken", "MaxResults", "NatGateways");
