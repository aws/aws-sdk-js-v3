// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstancesCommand,
  DescribeInstancesCommandInput,
  DescribeInstancesCommandOutput,
} from "../commands/DescribeInstancesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstances: (
  config: EC2PaginationConfiguration,
  input: DescribeInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstancesCommandOutput, NonNullable<DescribeInstancesCommandOutput["Reservations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInstancesCommandInput,
  DescribeInstancesCommandOutput,
  NonNullable<DescribeInstancesCommandOutput["Reservations"]>[number]
>(EC2Client, DescribeInstancesCommand, "NextToken", "NextToken", "MaxResults", "Reservations");
