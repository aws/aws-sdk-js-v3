// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReservationOfferingsCommand,
  ListReservationOfferingsCommandInput,
  ListReservationOfferingsCommandOutput,
} from "../commands/ListReservationOfferingsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReservationOfferings: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListReservationOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReservationOfferingsCommandOutput, NonNullable<ListReservationOfferingsCommandOutput["reservationOfferingsList"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListReservationOfferingsCommandInput,
  ListReservationOfferingsCommandOutput,
  NonNullable<ListReservationOfferingsCommandOutput["reservationOfferingsList"]>[number]
>(RedshiftServerlessClient, ListReservationOfferingsCommand, "nextToken", "nextToken", "maxResults", "reservationOfferingsList");
