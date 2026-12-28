// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceStatusCommand,
  DescribeInstanceStatusCommandInput,
  DescribeInstanceStatusCommandOutput,
} from "../commands/DescribeInstanceStatusCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceStatus: (
  config: EC2PaginationConfiguration,
  input: DescribeInstanceStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceStatusCommandOutput, NonNullable<DescribeInstanceStatusCommandOutput["InstanceStatuses"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInstanceStatusCommandInput,
  DescribeInstanceStatusCommandOutput,
  NonNullable<DescribeInstanceStatusCommandOutput["InstanceStatuses"]>[number]
>(EC2Client, DescribeInstanceStatusCommand, "NextToken", "NextToken", "MaxResults", "InstanceStatuses");
