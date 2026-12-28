// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReservationsCommand,
  ListReservationsCommandInput,
  ListReservationsCommandOutput,
} from "../commands/ListReservationsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReservations: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListReservationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReservationsCommandOutput, NonNullable<ListReservationsCommandOutput["reservationsList"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListReservationsCommandInput,
  ListReservationsCommandOutput,
  NonNullable<ListReservationsCommandOutput["reservationsList"]>[number]
>(RedshiftServerlessClient, ListReservationsCommand, "nextToken", "nextToken", "maxResults", "reservationsList");
