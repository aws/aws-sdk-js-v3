// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomMetricsCommand,
  ListCustomMetricsCommandInput,
  ListCustomMetricsCommandOutput,
} from "../commands/ListCustomMetricsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomMetrics: (
  config: IoTPaginationConfiguration,
  input: ListCustomMetricsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomMetricsCommandOutput, NonNullable<ListCustomMetricsCommandOutput["metricNames"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListCustomMetricsCommandInput,
  ListCustomMetricsCommandOutput,
  NonNullable<ListCustomMetricsCommandOutput["metricNames"]>[number]
>(IoTClient, ListCustomMetricsCommand, "nextToken", "nextToken", "maxResults", "metricNames");
