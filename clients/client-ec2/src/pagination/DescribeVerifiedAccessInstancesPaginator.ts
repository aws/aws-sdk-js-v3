// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVerifiedAccessInstancesCommand,
  DescribeVerifiedAccessInstancesCommandInput,
  DescribeVerifiedAccessInstancesCommandOutput,
} from "../commands/DescribeVerifiedAccessInstancesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVerifiedAccessInstances: (
  config: EC2PaginationConfiguration,
  input: DescribeVerifiedAccessInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVerifiedAccessInstancesCommandOutput, NonNullable<DescribeVerifiedAccessInstancesCommandOutput["VerifiedAccessInstances"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVerifiedAccessInstancesCommandInput,
  DescribeVerifiedAccessInstancesCommandOutput,
  NonNullable<DescribeVerifiedAccessInstancesCommandOutput["VerifiedAccessInstances"]>[number]
>(EC2Client, DescribeVerifiedAccessInstancesCommand, "NextToken", "NextToken", "MaxResults", "VerifiedAccessInstances");
