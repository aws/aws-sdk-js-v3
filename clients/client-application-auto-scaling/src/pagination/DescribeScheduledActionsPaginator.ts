// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationAutoScalingClient } from "../ApplicationAutoScalingClient";
import {
  DescribeScheduledActionsCommand,
  DescribeScheduledActionsCommandInput,
  DescribeScheduledActionsCommandOutput,
} from "../commands/DescribeScheduledActionsCommand";
import type { ApplicationAutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScheduledActions: (
  config: ApplicationAutoScalingPaginationConfiguration,
  input: DescribeScheduledActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScheduledActionsCommandOutput, NonNullable<DescribeScheduledActionsCommandOutput["ScheduledActions"]>[number]> = createPaginator<
  ApplicationAutoScalingPaginationConfiguration,
  DescribeScheduledActionsCommandInput,
  DescribeScheduledActionsCommandOutput,
  NonNullable<DescribeScheduledActionsCommandOutput["ScheduledActions"]>[number]
>(ApplicationAutoScalingClient, DescribeScheduledActionsCommand, "NextToken", "NextToken", "MaxResults", "ScheduledActions");
