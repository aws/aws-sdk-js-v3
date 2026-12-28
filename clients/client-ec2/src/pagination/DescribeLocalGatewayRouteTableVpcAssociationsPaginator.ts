// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLocalGatewayRouteTableVpcAssociationsCommand,
  DescribeLocalGatewayRouteTableVpcAssociationsCommandInput,
  DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput,
} from "../commands/DescribeLocalGatewayRouteTableVpcAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLocalGatewayRouteTableVpcAssociations: (
  config: EC2PaginationConfiguration,
  input: DescribeLocalGatewayRouteTableVpcAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput, NonNullable<DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput["LocalGatewayRouteTableVpcAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeLocalGatewayRouteTableVpcAssociationsCommandInput,
  DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput,
  NonNullable<DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput["LocalGatewayRouteTableVpcAssociations"]>[number]
>(EC2Client, DescribeLocalGatewayRouteTableVpcAssociationsCommand, "NextToken", "NextToken", "MaxResults", "LocalGatewayRouteTableVpcAssociations");
