// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AutoScalingClient } from "../AutoScalingClient";
import {
  DescribeAutoScalingInstancesCommand,
  DescribeAutoScalingInstancesCommandInput,
  DescribeAutoScalingInstancesCommandOutput,
} from "../commands/DescribeAutoScalingInstancesCommand";
import type { AutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAutoScalingInstances: (
  config: AutoScalingPaginationConfiguration,
  input: DescribeAutoScalingInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAutoScalingInstancesCommandOutput, NonNullable<DescribeAutoScalingInstancesCommandOutput["AutoScalingInstances"]>[number]> = createPaginator<
  AutoScalingPaginationConfiguration,
  DescribeAutoScalingInstancesCommandInput,
  DescribeAutoScalingInstancesCommandOutput,
  NonNullable<DescribeAutoScalingInstancesCommandOutput["AutoScalingInstances"]>[number]
>(AutoScalingClient, DescribeAutoScalingInstancesCommand, "NextToken", "NextToken", "MaxRecords", "AutoScalingInstances");
