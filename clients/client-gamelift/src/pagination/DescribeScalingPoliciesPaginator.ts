// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeScalingPoliciesCommand,
  DescribeScalingPoliciesCommandInput,
  DescribeScalingPoliciesCommandOutput,
} from "../commands/DescribeScalingPoliciesCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScalingPolicies: (
  config: GameLiftPaginationConfiguration,
  input: DescribeScalingPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScalingPoliciesCommandOutput, NonNullable<DescribeScalingPoliciesCommandOutput["ScalingPolicies"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  DescribeScalingPoliciesCommandInput,
  DescribeScalingPoliciesCommandOutput,
  NonNullable<DescribeScalingPoliciesCommandOutput["ScalingPolicies"]>[number]
>(GameLiftClient, DescribeScalingPoliciesCommand, "NextToken", "NextToken", "Limit", "ScalingPolicies");
