// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSecurityGroupsForVpcCommand,
  GetSecurityGroupsForVpcCommandInput,
  GetSecurityGroupsForVpcCommandOutput,
} from "../commands/GetSecurityGroupsForVpcCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSecurityGroupsForVpc: (
  config: EC2PaginationConfiguration,
  input: GetSecurityGroupsForVpcCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSecurityGroupsForVpcCommandOutput, NonNullable<GetSecurityGroupsForVpcCommandOutput["SecurityGroupForVpcs"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetSecurityGroupsForVpcCommandInput,
  GetSecurityGroupsForVpcCommandOutput,
  NonNullable<GetSecurityGroupsForVpcCommandOutput["SecurityGroupForVpcs"]>[number]
>(EC2Client, GetSecurityGroupsForVpcCommand, "NextToken", "NextToken", "MaxResults", "SecurityGroupForVpcs");
