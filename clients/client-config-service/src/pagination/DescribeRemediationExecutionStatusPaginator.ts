// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRemediationExecutionStatusCommand,
  DescribeRemediationExecutionStatusCommandInput,
  DescribeRemediationExecutionStatusCommandOutput,
} from "../commands/DescribeRemediationExecutionStatusCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRemediationExecutionStatus: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeRemediationExecutionStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRemediationExecutionStatusCommandOutput, NonNullable<DescribeRemediationExecutionStatusCommandOutput["RemediationExecutionStatuses"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeRemediationExecutionStatusCommandInput,
  DescribeRemediationExecutionStatusCommandOutput,
  NonNullable<DescribeRemediationExecutionStatusCommandOutput["RemediationExecutionStatuses"]>[number]
>(ConfigServiceClient, DescribeRemediationExecutionStatusCommand, "NextToken", "NextToken", "Limit", "RemediationExecutionStatuses");
