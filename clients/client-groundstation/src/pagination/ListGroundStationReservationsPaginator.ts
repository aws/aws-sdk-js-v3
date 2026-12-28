// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroundStationReservationsCommand,
  ListGroundStationReservationsCommandInput,
  ListGroundStationReservationsCommandOutput,
} from "../commands/ListGroundStationReservationsCommand";
import { GroundStationClient } from "../GroundStationClient";
import type { GroundStationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroundStationReservations: (
  config: GroundStationPaginationConfiguration,
  input: ListGroundStationReservationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroundStationReservationsCommandOutput, NonNullable<ListGroundStationReservationsCommandOutput["reservationList"]>[number]> = createPaginator<
  GroundStationPaginationConfiguration,
  ListGroundStationReservationsCommandInput,
  ListGroundStationReservationsCommandOutput,
  NonNullable<ListGroundStationReservationsCommandOutput["reservationList"]>[number]
>(GroundStationClient, ListGroundStationReservationsCommand, "nextToken", "nextToken", "maxResults", "reservationList");
