// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEgressOnlyInternetGatewaysCommand,
  DescribeEgressOnlyInternetGatewaysCommandInput,
  DescribeEgressOnlyInternetGatewaysCommandOutput,
} from "../commands/DescribeEgressOnlyInternetGatewaysCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEgressOnlyInternetGateways: (
  config: EC2PaginationConfiguration,
  input: DescribeEgressOnlyInternetGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEgressOnlyInternetGatewaysCommandOutput, NonNullable<DescribeEgressOnlyInternetGatewaysCommandOutput["EgressOnlyInternetGateways"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeEgressOnlyInternetGatewaysCommandInput,
  DescribeEgressOnlyInternetGatewaysCommandOutput,
  NonNullable<DescribeEgressOnlyInternetGatewaysCommandOutput["EgressOnlyInternetGateways"]>[number]
>(EC2Client, DescribeEgressOnlyInternetGatewaysCommand, "NextToken", "NextToken", "MaxResults", "EgressOnlyInternetGateways");
