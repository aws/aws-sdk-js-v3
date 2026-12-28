// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNetworkAclsCommand,
  DescribeNetworkAclsCommandInput,
  DescribeNetworkAclsCommandOutput,
} from "../commands/DescribeNetworkAclsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNetworkAcls: (
  config: EC2PaginationConfiguration,
  input: DescribeNetworkAclsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNetworkAclsCommandOutput, NonNullable<DescribeNetworkAclsCommandOutput["NetworkAcls"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeNetworkAclsCommandInput,
  DescribeNetworkAclsCommandOutput,
  NonNullable<DescribeNetworkAclsCommandOutput["NetworkAcls"]>[number]
>(EC2Client, DescribeNetworkAclsCommand, "NextToken", "NextToken", "MaxResults", "NetworkAcls");
