// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationAutoScalingClient } from "../ApplicationAutoScalingClient";
import {
  DescribeScalingPoliciesCommand,
  DescribeScalingPoliciesCommandInput,
  DescribeScalingPoliciesCommandOutput,
} from "../commands/DescribeScalingPoliciesCommand";
import type { ApplicationAutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScalingPolicies: (
  config: ApplicationAutoScalingPaginationConfiguration,
  input: DescribeScalingPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScalingPoliciesCommandOutput, NonNullable<DescribeScalingPoliciesCommandOutput["ScalingPolicies"]>[number]> = createPaginator<
  ApplicationAutoScalingPaginationConfiguration,
  DescribeScalingPoliciesCommandInput,
  DescribeScalingPoliciesCommandOutput,
  NonNullable<DescribeScalingPoliciesCommandOutput["ScalingPolicies"]>[number]
>(ApplicationAutoScalingClient, DescribeScalingPoliciesCommand, "NextToken", "NextToken", "MaxResults", "ScalingPolicies");
