// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLocalGatewayVirtualInterfacesCommand,
  DescribeLocalGatewayVirtualInterfacesCommandInput,
  DescribeLocalGatewayVirtualInterfacesCommandOutput,
} from "../commands/DescribeLocalGatewayVirtualInterfacesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLocalGatewayVirtualInterfaces: (
  config: EC2PaginationConfiguration,
  input: DescribeLocalGatewayVirtualInterfacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLocalGatewayVirtualInterfacesCommandOutput, NonNullable<DescribeLocalGatewayVirtualInterfacesCommandOutput["LocalGatewayVirtualInterfaces"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeLocalGatewayVirtualInterfacesCommandInput,
  DescribeLocalGatewayVirtualInterfacesCommandOutput,
  NonNullable<DescribeLocalGatewayVirtualInterfacesCommandOutput["LocalGatewayVirtualInterfaces"]>[number]
>(EC2Client, DescribeLocalGatewayVirtualInterfacesCommand, "NextToken", "NextToken", "MaxResults", "LocalGatewayVirtualInterfaces");
