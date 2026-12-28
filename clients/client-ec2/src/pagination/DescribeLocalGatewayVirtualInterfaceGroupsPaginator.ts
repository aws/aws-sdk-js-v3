// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLocalGatewayVirtualInterfaceGroupsCommand,
  DescribeLocalGatewayVirtualInterfaceGroupsCommandInput,
  DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput,
} from "../commands/DescribeLocalGatewayVirtualInterfaceGroupsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLocalGatewayVirtualInterfaceGroups: (
  config: EC2PaginationConfiguration,
  input: DescribeLocalGatewayVirtualInterfaceGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput, NonNullable<DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput["LocalGatewayVirtualInterfaceGroups"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeLocalGatewayVirtualInterfaceGroupsCommandInput,
  DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput,
  NonNullable<DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput["LocalGatewayVirtualInterfaceGroups"]>[number]
>(EC2Client, DescribeLocalGatewayVirtualInterfaceGroupsCommand, "NextToken", "NextToken", "MaxResults", "LocalGatewayVirtualInterfaceGroups");
