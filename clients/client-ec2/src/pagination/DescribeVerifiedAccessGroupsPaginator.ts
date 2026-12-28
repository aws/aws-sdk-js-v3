// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVerifiedAccessGroupsCommand,
  DescribeVerifiedAccessGroupsCommandInput,
  DescribeVerifiedAccessGroupsCommandOutput,
} from "../commands/DescribeVerifiedAccessGroupsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVerifiedAccessGroups: (
  config: EC2PaginationConfiguration,
  input: DescribeVerifiedAccessGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVerifiedAccessGroupsCommandOutput, NonNullable<DescribeVerifiedAccessGroupsCommandOutput["VerifiedAccessGroups"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVerifiedAccessGroupsCommandInput,
  DescribeVerifiedAccessGroupsCommandOutput,
  NonNullable<DescribeVerifiedAccessGroupsCommandOutput["VerifiedAccessGroups"]>[number]
>(EC2Client, DescribeVerifiedAccessGroupsCommand, "NextToken", "NextToken", "MaxResults", "VerifiedAccessGroups");
