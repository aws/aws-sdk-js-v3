// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLandingZonesCommand,
  ListLandingZonesCommandInput,
  ListLandingZonesCommandOutput,
} from "../commands/ListLandingZonesCommand";
import { ControlTowerClient } from "../ControlTowerClient";
import type { ControlTowerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLandingZones: (
  config: ControlTowerPaginationConfiguration,
  input: ListLandingZonesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLandingZonesCommandOutput, NonNullable<ListLandingZonesCommandOutput["landingZones"]>[number]> = createPaginator<
  ControlTowerPaginationConfiguration,
  ListLandingZonesCommandInput,
  ListLandingZonesCommandOutput,
  NonNullable<ListLandingZonesCommandOutput["landingZones"]>[number]
>(ControlTowerClient, ListLandingZonesCommand, "nextToken", "nextToken", "maxResults", "landingZones");
