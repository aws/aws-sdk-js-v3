// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMaintenanceWindowScheduleCommand,
  DescribeMaintenanceWindowScheduleCommandInput,
  DescribeMaintenanceWindowScheduleCommandOutput,
} from "../commands/DescribeMaintenanceWindowScheduleCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMaintenanceWindowSchedule: (
  config: SSMPaginationConfiguration,
  input: DescribeMaintenanceWindowScheduleCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMaintenanceWindowScheduleCommandOutput, NonNullable<DescribeMaintenanceWindowScheduleCommandOutput["ScheduledWindowExecutions"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeMaintenanceWindowScheduleCommandInput,
  DescribeMaintenanceWindowScheduleCommandOutput,
  NonNullable<DescribeMaintenanceWindowScheduleCommandOutput["ScheduledWindowExecutions"]>[number]
>(SSMClient, DescribeMaintenanceWindowScheduleCommand, "NextToken", "NextToken", "MaxResults", "ScheduledWindowExecutions");
