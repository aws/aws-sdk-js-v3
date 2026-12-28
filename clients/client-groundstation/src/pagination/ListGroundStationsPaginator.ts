// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroundStationsCommand,
  ListGroundStationsCommandInput,
  ListGroundStationsCommandOutput,
} from "../commands/ListGroundStationsCommand";
import { GroundStationClient } from "../GroundStationClient";
import type { GroundStationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroundStations: (
  config: GroundStationPaginationConfiguration,
  input: ListGroundStationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroundStationsCommandOutput, NonNullable<ListGroundStationsCommandOutput["groundStationList"]>[number]> = createPaginator<
  GroundStationPaginationConfiguration,
  ListGroundStationsCommandInput,
  ListGroundStationsCommandOutput,
  NonNullable<ListGroundStationsCommandOutput["groundStationList"]>[number]
>(GroundStationClient, ListGroundStationsCommand, "nextToken", "nextToken", "maxResults", "groundStationList");
