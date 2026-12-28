// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSatellitesCommand,
  ListSatellitesCommandInput,
  ListSatellitesCommandOutput,
} from "../commands/ListSatellitesCommand";
import { GroundStationClient } from "../GroundStationClient";
import type { GroundStationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSatellites: (
  config: GroundStationPaginationConfiguration,
  input: ListSatellitesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSatellitesCommandOutput, NonNullable<ListSatellitesCommandOutput["satellites"]>[number]> = createPaginator<
  GroundStationPaginationConfiguration,
  ListSatellitesCommandInput,
  ListSatellitesCommandOutput,
  NonNullable<ListSatellitesCommandOutput["satellites"]>[number]
>(GroundStationClient, ListSatellitesCommand, "nextToken", "nextToken", "maxResults", "satellites");
