// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchClient } from "../CloudWatchClient";
import {
  DescribeAnomalyDetectorsCommand,
  DescribeAnomalyDetectorsCommandInput,
  DescribeAnomalyDetectorsCommandOutput,
} from "../commands/DescribeAnomalyDetectorsCommand";
import type { CloudWatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAnomalyDetectors: (
  config: CloudWatchPaginationConfiguration,
  input: DescribeAnomalyDetectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAnomalyDetectorsCommandOutput, NonNullable<DescribeAnomalyDetectorsCommandOutput["AnomalyDetectors"]>[number]> = createPaginator<
  CloudWatchPaginationConfiguration,
  DescribeAnomalyDetectorsCommandInput,
  DescribeAnomalyDetectorsCommandOutput,
  NonNullable<DescribeAnomalyDetectorsCommandOutput["AnomalyDetectors"]>[number]
>(CloudWatchClient, DescribeAnomalyDetectorsCommand, "NextToken", "NextToken", "MaxResults", "AnomalyDetectors");
