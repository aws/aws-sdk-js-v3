// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFleetMetricsCommand,
  ListFleetMetricsCommandInput,
  ListFleetMetricsCommandOutput,
} from "../commands/ListFleetMetricsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFleetMetrics: (
  config: IoTPaginationConfiguration,
  input: ListFleetMetricsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFleetMetricsCommandOutput, NonNullable<ListFleetMetricsCommandOutput["fleetMetrics"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListFleetMetricsCommandInput,
  ListFleetMetricsCommandOutput,
  NonNullable<ListFleetMetricsCommandOutput["fleetMetrics"]>[number]
>(IoTClient, ListFleetMetricsCommand, "nextToken", "nextToken", "maxResults", "fleetMetrics");
