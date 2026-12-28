// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewayMulticastDomainsCommand,
  DescribeTransitGatewayMulticastDomainsCommandInput,
  DescribeTransitGatewayMulticastDomainsCommandOutput,
} from "../commands/DescribeTransitGatewayMulticastDomainsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGatewayMulticastDomains: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewayMulticastDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewayMulticastDomainsCommandOutput, NonNullable<DescribeTransitGatewayMulticastDomainsCommandOutput["TransitGatewayMulticastDomains"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewayMulticastDomainsCommandInput,
  DescribeTransitGatewayMulticastDomainsCommandOutput,
  NonNullable<DescribeTransitGatewayMulticastDomainsCommandOutput["TransitGatewayMulticastDomains"]>[number]
>(EC2Client, DescribeTransitGatewayMulticastDomainsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayMulticastDomains");
