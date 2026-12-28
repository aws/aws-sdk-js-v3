// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMaintenanceWindowExecutionTasksCommand,
  DescribeMaintenanceWindowExecutionTasksCommandInput,
  DescribeMaintenanceWindowExecutionTasksCommandOutput,
} from "../commands/DescribeMaintenanceWindowExecutionTasksCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMaintenanceWindowExecutionTasks: (
  config: SSMPaginationConfiguration,
  input: DescribeMaintenanceWindowExecutionTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMaintenanceWindowExecutionTasksCommandOutput, NonNullable<DescribeMaintenanceWindowExecutionTasksCommandOutput["WindowExecutionTaskIdentities"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeMaintenanceWindowExecutionTasksCommandInput,
  DescribeMaintenanceWindowExecutionTasksCommandOutput,
  NonNullable<DescribeMaintenanceWindowExecutionTasksCommandOutput["WindowExecutionTaskIdentities"]>[number]
>(SSMClient, DescribeMaintenanceWindowExecutionTasksCommand, "NextToken", "NextToken", "MaxResults", "WindowExecutionTaskIdentities");
