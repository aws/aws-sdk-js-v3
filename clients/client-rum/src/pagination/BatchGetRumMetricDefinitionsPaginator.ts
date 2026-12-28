// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  BatchGetRumMetricDefinitionsCommand,
  BatchGetRumMetricDefinitionsCommandInput,
  BatchGetRumMetricDefinitionsCommandOutput,
} from "../commands/BatchGetRumMetricDefinitionsCommand";
import { RUMClient } from "../RUMClient";
import type { RUMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateBatchGetRumMetricDefinitions: (
  config: RUMPaginationConfiguration,
  input: BatchGetRumMetricDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<BatchGetRumMetricDefinitionsCommandOutput, NonNullable<BatchGetRumMetricDefinitionsCommandOutput["MetricDefinitions"]>[number]> = createPaginator<
  RUMPaginationConfiguration,
  BatchGetRumMetricDefinitionsCommandInput,
  BatchGetRumMetricDefinitionsCommandOutput,
  NonNullable<BatchGetRumMetricDefinitionsCommandOutput["MetricDefinitions"]>[number]
>(RUMClient, BatchGetRumMetricDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "MetricDefinitions");
