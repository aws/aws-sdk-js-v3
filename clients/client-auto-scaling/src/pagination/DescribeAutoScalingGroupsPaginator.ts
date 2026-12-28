// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AutoScalingClient } from "../AutoScalingClient";
import {
  DescribeAutoScalingGroupsCommand,
  DescribeAutoScalingGroupsCommandInput,
  DescribeAutoScalingGroupsCommandOutput,
} from "../commands/DescribeAutoScalingGroupsCommand";
import type { AutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAutoScalingGroups: (
  config: AutoScalingPaginationConfiguration,
  input: DescribeAutoScalingGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAutoScalingGroupsCommandOutput, NonNullable<DescribeAutoScalingGroupsCommandOutput["AutoScalingGroups"]>[number]> = createPaginator<
  AutoScalingPaginationConfiguration,
  DescribeAutoScalingGroupsCommandInput,
  DescribeAutoScalingGroupsCommandOutput,
  NonNullable<DescribeAutoScalingGroupsCommandOutput["AutoScalingGroups"]>[number]
>(AutoScalingClient, DescribeAutoScalingGroupsCommand, "NextToken", "NextToken", "MaxRecords", "AutoScalingGroups");
