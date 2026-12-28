// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAutomationStepExecutionsCommand,
  DescribeAutomationStepExecutionsCommandInput,
  DescribeAutomationStepExecutionsCommandOutput,
} from "../commands/DescribeAutomationStepExecutionsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAutomationStepExecutions: (
  config: SSMPaginationConfiguration,
  input: DescribeAutomationStepExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAutomationStepExecutionsCommandOutput, NonNullable<DescribeAutomationStepExecutionsCommandOutput["StepExecutions"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeAutomationStepExecutionsCommandInput,
  DescribeAutomationStepExecutionsCommandOutput,
  NonNullable<DescribeAutomationStepExecutionsCommandOutput["StepExecutions"]>[number]
>(SSMClient, DescribeAutomationStepExecutionsCommand, "NextToken", "NextToken", "MaxResults", "StepExecutions");
