// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationAutoScalingClient } from "../ApplicationAutoScalingClient";
import {
  DescribeScalingActivitiesCommand,
  DescribeScalingActivitiesCommandInput,
  DescribeScalingActivitiesCommandOutput,
} from "../commands/DescribeScalingActivitiesCommand";
import type { ApplicationAutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScalingActivities: (
  config: ApplicationAutoScalingPaginationConfiguration,
  input: DescribeScalingActivitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScalingActivitiesCommandOutput, NonNullable<DescribeScalingActivitiesCommandOutput["ScalingActivities"]>[number]> = createPaginator<
  ApplicationAutoScalingPaginationConfiguration,
  DescribeScalingActivitiesCommandInput,
  DescribeScalingActivitiesCommandOutput,
  NonNullable<DescribeScalingActivitiesCommandOutput["ScalingActivities"]>[number]
>(ApplicationAutoScalingClient, DescribeScalingActivitiesCommand, "NextToken", "NextToken", "MaxResults", "ScalingActivities");
