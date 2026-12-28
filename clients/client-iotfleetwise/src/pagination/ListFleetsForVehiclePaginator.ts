// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFleetsForVehicleCommand,
  ListFleetsForVehicleCommandInput,
  ListFleetsForVehicleCommandOutput,
} from "../commands/ListFleetsForVehicleCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFleetsForVehicle: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListFleetsForVehicleCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFleetsForVehicleCommandOutput, NonNullable<ListFleetsForVehicleCommandOutput["fleets"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListFleetsForVehicleCommandInput,
  ListFleetsForVehicleCommandOutput,
  NonNullable<ListFleetsForVehicleCommandOutput["fleets"]>[number]
>(IoTFleetWiseClient, ListFleetsForVehicleCommand, "nextToken", "nextToken", "maxResults", "fleets");
