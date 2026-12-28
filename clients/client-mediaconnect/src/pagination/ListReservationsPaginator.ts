// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReservationsCommand,
  ListReservationsCommandInput,
  ListReservationsCommandOutput,
} from "../commands/ListReservationsCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReservations: (
  config: MediaConnectPaginationConfiguration,
  input: ListReservationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReservationsCommandOutput, NonNullable<ListReservationsCommandOutput["Reservations"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListReservationsCommandInput,
  ListReservationsCommandOutput,
  NonNullable<ListReservationsCommandOutput["Reservations"]>[number]
>(MediaConnectClient, ListReservationsCommand, "NextToken", "NextToken", "MaxResults", "Reservations");
