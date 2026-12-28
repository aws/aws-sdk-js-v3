// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAwsNetworkPerformanceDataCommand,
  GetAwsNetworkPerformanceDataCommandInput,
  GetAwsNetworkPerformanceDataCommandOutput,
} from "../commands/GetAwsNetworkPerformanceDataCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAwsNetworkPerformanceData: (
  config: EC2PaginationConfiguration,
  input: GetAwsNetworkPerformanceDataCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAwsNetworkPerformanceDataCommandOutput, NonNullable<GetAwsNetworkPerformanceDataCommandOutput["DataResponses"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetAwsNetworkPerformanceDataCommandInput,
  GetAwsNetworkPerformanceDataCommandOutput,
  NonNullable<GetAwsNetworkPerformanceDataCommandOutput["DataResponses"]>[number]
>(EC2Client, GetAwsNetworkPerformanceDataCommand, "NextToken", "NextToken", "MaxResults", "DataResponses");
