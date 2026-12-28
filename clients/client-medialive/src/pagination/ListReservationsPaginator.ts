// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReservationsCommand,
  ListReservationsCommandInput,
  ListReservationsCommandOutput,
} from "../commands/ListReservationsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReservations: (
  config: MediaLivePaginationConfiguration,
  input: ListReservationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReservationsCommandOutput, NonNullable<ListReservationsCommandOutput["Reservations"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListReservationsCommandInput,
  ListReservationsCommandOutput,
  NonNullable<ListReservationsCommandOutput["Reservations"]>[number]
>(MediaLiveClient, ListReservationsCommand, "NextToken", "NextToken", "MaxResults", "Reservations");
