// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeScheduledInstancesCommand,
  DescribeScheduledInstancesCommandInput,
  DescribeScheduledInstancesCommandOutput,
} from "../commands/DescribeScheduledInstancesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScheduledInstances: (
  config: EC2PaginationConfiguration,
  input: DescribeScheduledInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScheduledInstancesCommandOutput, NonNullable<DescribeScheduledInstancesCommandOutput["ScheduledInstanceSet"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeScheduledInstancesCommandInput,
  DescribeScheduledInstancesCommandOutput,
  NonNullable<DescribeScheduledInstancesCommandOutput["ScheduledInstanceSet"]>[number]
>(EC2Client, DescribeScheduledInstancesCommand, "NextToken", "NextToken", "MaxResults", "ScheduledInstanceSet");
