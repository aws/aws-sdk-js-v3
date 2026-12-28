// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFlowLogsCommand,
  DescribeFlowLogsCommandInput,
  DescribeFlowLogsCommandOutput,
} from "../commands/DescribeFlowLogsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFlowLogs: (
  config: EC2PaginationConfiguration,
  input: DescribeFlowLogsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFlowLogsCommandOutput, NonNullable<DescribeFlowLogsCommandOutput["FlowLogs"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeFlowLogsCommandInput,
  DescribeFlowLogsCommandOutput,
  NonNullable<DescribeFlowLogsCommandOutput["FlowLogs"]>[number]
>(EC2Client, DescribeFlowLogsCommand, "NextToken", "NextToken", "MaxResults", "FlowLogs");
