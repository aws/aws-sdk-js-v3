// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVpcEndpointServicePermissionsCommand,
  DescribeVpcEndpointServicePermissionsCommandInput,
  DescribeVpcEndpointServicePermissionsCommandOutput,
} from "../commands/DescribeVpcEndpointServicePermissionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVpcEndpointServicePermissions: (
  config: EC2PaginationConfiguration,
  input: DescribeVpcEndpointServicePermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVpcEndpointServicePermissionsCommandOutput, NonNullable<DescribeVpcEndpointServicePermissionsCommandOutput["AllowedPrincipals"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVpcEndpointServicePermissionsCommandInput,
  DescribeVpcEndpointServicePermissionsCommandOutput,
  NonNullable<DescribeVpcEndpointServicePermissionsCommandOutput["AllowedPrincipals"]>[number]
>(EC2Client, DescribeVpcEndpointServicePermissionsCommand, "NextToken", "NextToken", "MaxResults", "AllowedPrincipals");
