// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMetricValuesCommand,
  ListMetricValuesCommandInput,
  ListMetricValuesCommandOutput,
} from "../commands/ListMetricValuesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMetricValues: (
  config: IoTPaginationConfiguration,
  input: ListMetricValuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMetricValuesCommandOutput, NonNullable<ListMetricValuesCommandOutput["metricDatumList"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListMetricValuesCommandInput,
  ListMetricValuesCommandOutput,
  NonNullable<ListMetricValuesCommandOutput["metricDatumList"]>[number]
>(IoTClient, ListMetricValuesCommand, "nextToken", "nextToken", "maxResults", "metricDatumList");
