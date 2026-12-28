// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMaintenanceWindowsCommand,
  DescribeMaintenanceWindowsCommandInput,
  DescribeMaintenanceWindowsCommandOutput,
} from "../commands/DescribeMaintenanceWindowsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMaintenanceWindows: (
  config: SSMPaginationConfiguration,
  input: DescribeMaintenanceWindowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMaintenanceWindowsCommandOutput, NonNullable<DescribeMaintenanceWindowsCommandOutput["WindowIdentities"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeMaintenanceWindowsCommandInput,
  DescribeMaintenanceWindowsCommandOutput,
  NonNullable<DescribeMaintenanceWindowsCommandOutput["WindowIdentities"]>[number]
>(SSMClient, DescribeMaintenanceWindowsCommand, "NextToken", "NextToken", "MaxResults", "WindowIdentities");
