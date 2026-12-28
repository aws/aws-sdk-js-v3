// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AutoScalingClient } from "../AutoScalingClient";
import {
  DescribeScalingActivitiesCommand,
  DescribeScalingActivitiesCommandInput,
  DescribeScalingActivitiesCommandOutput,
} from "../commands/DescribeScalingActivitiesCommand";
import type { AutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScalingActivities: (
  config: AutoScalingPaginationConfiguration,
  input: DescribeScalingActivitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScalingActivitiesCommandOutput, NonNullable<DescribeScalingActivitiesCommandOutput["Activities"]>[number]> = createPaginator<
  AutoScalingPaginationConfiguration,
  DescribeScalingActivitiesCommandInput,
  DescribeScalingActivitiesCommandOutput,
  NonNullable<DescribeScalingActivitiesCommandOutput["Activities"]>[number]
>(AutoScalingClient, DescribeScalingActivitiesCommand, "NextToken", "NextToken", "MaxRecords", "Activities");
