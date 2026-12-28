// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNetworkInterfacePermissionsCommand,
  DescribeNetworkInterfacePermissionsCommandInput,
  DescribeNetworkInterfacePermissionsCommandOutput,
} from "../commands/DescribeNetworkInterfacePermissionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNetworkInterfacePermissions: (
  config: EC2PaginationConfiguration,
  input: DescribeNetworkInterfacePermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNetworkInterfacePermissionsCommandOutput, NonNullable<DescribeNetworkInterfacePermissionsCommandOutput["NetworkInterfacePermissions"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeNetworkInterfacePermissionsCommandInput,
  DescribeNetworkInterfacePermissionsCommandOutput,
  NonNullable<DescribeNetworkInterfacePermissionsCommandOutput["NetworkInterfacePermissions"]>[number]
>(EC2Client, DescribeNetworkInterfacePermissionsCommand, "NextToken", "NextToken", "MaxResults", "NetworkInterfacePermissions");
