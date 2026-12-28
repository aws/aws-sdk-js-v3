// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AutoScalingClient } from "../AutoScalingClient";
import {
  DescribeScheduledActionsCommand,
  DescribeScheduledActionsCommandInput,
  DescribeScheduledActionsCommandOutput,
} from "../commands/DescribeScheduledActionsCommand";
import type { AutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScheduledActions: (
  config: AutoScalingPaginationConfiguration,
  input: DescribeScheduledActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScheduledActionsCommandOutput, NonNullable<DescribeScheduledActionsCommandOutput["ScheduledUpdateGroupActions"]>[number]> = createPaginator<
  AutoScalingPaginationConfiguration,
  DescribeScheduledActionsCommandInput,
  DescribeScheduledActionsCommandOutput,
  NonNullable<DescribeScheduledActionsCommandOutput["ScheduledUpdateGroupActions"]>[number]
>(AutoScalingClient, DescribeScheduledActionsCommand, "NextToken", "NextToken", "MaxRecords", "ScheduledUpdateGroupActions");
