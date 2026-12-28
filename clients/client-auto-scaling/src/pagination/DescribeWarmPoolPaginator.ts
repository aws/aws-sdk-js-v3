// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AutoScalingClient } from "../AutoScalingClient";
import {
  DescribeWarmPoolCommand,
  DescribeWarmPoolCommandInput,
  DescribeWarmPoolCommandOutput,
} from "../commands/DescribeWarmPoolCommand";
import type { AutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeWarmPool: (
  config: AutoScalingPaginationConfiguration,
  input: DescribeWarmPoolCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeWarmPoolCommandOutput, NonNullable<DescribeWarmPoolCommandOutput["Instances"]>[number]> = createPaginator<
  AutoScalingPaginationConfiguration,
  DescribeWarmPoolCommandInput,
  DescribeWarmPoolCommandOutput,
  NonNullable<DescribeWarmPoolCommandOutput["Instances"]>[number]
>(AutoScalingClient, DescribeWarmPoolCommand, "NextToken", "NextToken", "MaxRecords", "Instances");
