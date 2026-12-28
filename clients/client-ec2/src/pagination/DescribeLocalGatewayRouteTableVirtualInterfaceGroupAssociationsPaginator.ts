// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommand,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput,
} from "../commands/DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations: (
  config: EC2PaginationConfiguration,
  input: DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput, NonNullable<DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput["LocalGatewayRouteTableVirtualInterfaceGroupAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput,
  NonNullable<DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput["LocalGatewayRouteTableVirtualInterfaceGroupAssociations"]>[number]
>(EC2Client, DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommand, "NextToken", "NextToken", "MaxResults", "LocalGatewayRouteTableVirtualInterfaceGroupAssociations");
