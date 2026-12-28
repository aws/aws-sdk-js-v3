// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMaintenanceWindowsForTargetCommand,
  DescribeMaintenanceWindowsForTargetCommandInput,
  DescribeMaintenanceWindowsForTargetCommandOutput,
} from "../commands/DescribeMaintenanceWindowsForTargetCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMaintenanceWindowsForTarget: (
  config: SSMPaginationConfiguration,
  input: DescribeMaintenanceWindowsForTargetCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMaintenanceWindowsForTargetCommandOutput, NonNullable<DescribeMaintenanceWindowsForTargetCommandOutput["WindowIdentities"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeMaintenanceWindowsForTargetCommandInput,
  DescribeMaintenanceWindowsForTargetCommandOutput,
  NonNullable<DescribeMaintenanceWindowsForTargetCommandOutput["WindowIdentities"]>[number]
>(SSMClient, DescribeMaintenanceWindowsForTargetCommand, "NextToken", "NextToken", "MaxResults", "WindowIdentities");
