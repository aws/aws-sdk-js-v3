// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ForecastGeofenceEventsCommand,
  ForecastGeofenceEventsCommandInput,
  ForecastGeofenceEventsCommandOutput,
} from "../commands/ForecastGeofenceEventsCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateForecastGeofenceEvents: (
  config: LocationPaginationConfiguration,
  input: ForecastGeofenceEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ForecastGeofenceEventsCommandOutput, NonNullable<ForecastGeofenceEventsCommandOutput["ForecastedEvents"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ForecastGeofenceEventsCommandInput,
  ForecastGeofenceEventsCommandOutput,
  NonNullable<ForecastGeofenceEventsCommandOutput["ForecastedEvents"]>[number]
>(LocationClient, ForecastGeofenceEventsCommand, "NextToken", "NextToken", "MaxResults", "ForecastedEvents");
