// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAutomationExecutionsCommand,
  DescribeAutomationExecutionsCommandInput,
  DescribeAutomationExecutionsCommandOutput,
} from "../commands/DescribeAutomationExecutionsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAutomationExecutions: (
  config: SSMPaginationConfiguration,
  input: DescribeAutomationExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAutomationExecutionsCommandOutput, NonNullable<DescribeAutomationExecutionsCommandOutput["AutomationExecutionMetadataList"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeAutomationExecutionsCommandInput,
  DescribeAutomationExecutionsCommandOutput,
  NonNullable<DescribeAutomationExecutionsCommandOutput["AutomationExecutionMetadataList"]>[number]
>(SSMClient, DescribeAutomationExecutionsCommand, "NextToken", "NextToken", "MaxResults", "AutomationExecutionMetadataList");
