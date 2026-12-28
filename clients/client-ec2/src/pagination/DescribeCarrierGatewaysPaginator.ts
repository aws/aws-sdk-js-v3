// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCarrierGatewaysCommand,
  DescribeCarrierGatewaysCommandInput,
  DescribeCarrierGatewaysCommandOutput,
} from "../commands/DescribeCarrierGatewaysCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCarrierGateways: (
  config: EC2PaginationConfiguration,
  input: DescribeCarrierGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCarrierGatewaysCommandOutput, NonNullable<DescribeCarrierGatewaysCommandOutput["CarrierGateways"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCarrierGatewaysCommandInput,
  DescribeCarrierGatewaysCommandOutput,
  NonNullable<DescribeCarrierGatewaysCommandOutput["CarrierGateways"]>[number]
>(EC2Client, DescribeCarrierGatewaysCommand, "NextToken", "NextToken", "MaxResults", "CarrierGateways");
