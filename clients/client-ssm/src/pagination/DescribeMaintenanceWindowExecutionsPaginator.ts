// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMaintenanceWindowExecutionsCommand,
  DescribeMaintenanceWindowExecutionsCommandInput,
  DescribeMaintenanceWindowExecutionsCommandOutput,
} from "../commands/DescribeMaintenanceWindowExecutionsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMaintenanceWindowExecutions: (
  config: SSMPaginationConfiguration,
  input: DescribeMaintenanceWindowExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMaintenanceWindowExecutionsCommandOutput, NonNullable<DescribeMaintenanceWindowExecutionsCommandOutput["WindowExecutions"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeMaintenanceWindowExecutionsCommandInput,
  DescribeMaintenanceWindowExecutionsCommandOutput,
  NonNullable<DescribeMaintenanceWindowExecutionsCommandOutput["WindowExecutions"]>[number]
>(SSMClient, DescribeMaintenanceWindowExecutionsCommand, "NextToken", "NextToken", "MaxResults", "WindowExecutions");
