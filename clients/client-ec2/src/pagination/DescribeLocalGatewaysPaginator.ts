// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLocalGatewaysCommand,
  DescribeLocalGatewaysCommandInput,
  DescribeLocalGatewaysCommandOutput,
} from "../commands/DescribeLocalGatewaysCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLocalGateways: (
  config: EC2PaginationConfiguration,
  input: DescribeLocalGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLocalGatewaysCommandOutput, NonNullable<DescribeLocalGatewaysCommandOutput["LocalGateways"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeLocalGatewaysCommandInput,
  DescribeLocalGatewaysCommandOutput,
  NonNullable<DescribeLocalGatewaysCommandOutput["LocalGateways"]>[number]
>(EC2Client, DescribeLocalGatewaysCommand, "NextToken", "NextToken", "MaxResults", "LocalGateways");
