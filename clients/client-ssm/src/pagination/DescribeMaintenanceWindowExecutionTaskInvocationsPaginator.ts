// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMaintenanceWindowExecutionTaskInvocationsCommand,
  DescribeMaintenanceWindowExecutionTaskInvocationsCommandInput,
  DescribeMaintenanceWindowExecutionTaskInvocationsCommandOutput,
} from "../commands/DescribeMaintenanceWindowExecutionTaskInvocationsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMaintenanceWindowExecutionTaskInvocations: (
  config: SSMPaginationConfiguration,
  input: DescribeMaintenanceWindowExecutionTaskInvocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMaintenanceWindowExecutionTaskInvocationsCommandOutput, NonNullable<DescribeMaintenanceWindowExecutionTaskInvocationsCommandOutput["WindowExecutionTaskInvocationIdentities"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeMaintenanceWindowExecutionTaskInvocationsCommandInput,
  DescribeMaintenanceWindowExecutionTaskInvocationsCommandOutput,
  NonNullable<DescribeMaintenanceWindowExecutionTaskInvocationsCommandOutput["WindowExecutionTaskInvocationIdentities"]>[number]
>(SSMClient, DescribeMaintenanceWindowExecutionTaskInvocationsCommand, "NextToken", "NextToken", "MaxResults", "WindowExecutionTaskInvocationIdentities");
