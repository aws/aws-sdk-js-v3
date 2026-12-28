// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationAutoScalingClient } from "../ApplicationAutoScalingClient";
import {
  DescribeScalableTargetsCommand,
  DescribeScalableTargetsCommandInput,
  DescribeScalableTargetsCommandOutput,
} from "../commands/DescribeScalableTargetsCommand";
import type { ApplicationAutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScalableTargets: (
  config: ApplicationAutoScalingPaginationConfiguration,
  input: DescribeScalableTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScalableTargetsCommandOutput, NonNullable<DescribeScalableTargetsCommandOutput["ScalableTargets"]>[number]> = createPaginator<
  ApplicationAutoScalingPaginationConfiguration,
  DescribeScalableTargetsCommandInput,
  DescribeScalableTargetsCommandOutput,
  NonNullable<DescribeScalableTargetsCommandOutput["ScalableTargets"]>[number]
>(ApplicationAutoScalingClient, DescribeScalableTargetsCommand, "NextToken", "NextToken", "MaxResults", "ScalableTargets");
