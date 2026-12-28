// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCapacityReservationsCommand,
  ListCapacityReservationsCommandInput,
  ListCapacityReservationsCommandOutput,
} from "../commands/ListCapacityReservationsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCapacityReservations: (
  config: SageMakerPaginationConfiguration,
  input: ListCapacityReservationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCapacityReservationsCommandOutput, NonNullable<ListCapacityReservationsCommandOutput["CapacityReservationSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListCapacityReservationsCommandInput,
  ListCapacityReservationsCommandOutput,
  NonNullable<ListCapacityReservationsCommandOutput["CapacityReservationSummaries"]>[number]
>(SageMakerClient, ListCapacityReservationsCommand, "NextToken", "NextToken", "MaxResults", "CapacityReservationSummaries");
