// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInternetGatewaysCommand,
  DescribeInternetGatewaysCommandInput,
  DescribeInternetGatewaysCommandOutput,
} from "../commands/DescribeInternetGatewaysCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInternetGateways: (
  config: EC2PaginationConfiguration,
  input: DescribeInternetGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInternetGatewaysCommandOutput, NonNullable<DescribeInternetGatewaysCommandOutput["InternetGateways"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInternetGatewaysCommandInput,
  DescribeInternetGatewaysCommandOutput,
  NonNullable<DescribeInternetGatewaysCommandOutput["InternetGateways"]>[number]
>(EC2Client, DescribeInternetGatewaysCommand, "NextToken", "NextToken", "MaxResults", "InternetGateways");
