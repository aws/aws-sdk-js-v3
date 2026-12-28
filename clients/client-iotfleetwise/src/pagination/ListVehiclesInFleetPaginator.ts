// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVehiclesInFleetCommand,
  ListVehiclesInFleetCommandInput,
  ListVehiclesInFleetCommandOutput,
} from "../commands/ListVehiclesInFleetCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVehiclesInFleet: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListVehiclesInFleetCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVehiclesInFleetCommandOutput, NonNullable<ListVehiclesInFleetCommandOutput["vehicles"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListVehiclesInFleetCommandInput,
  ListVehiclesInFleetCommandOutput,
  NonNullable<ListVehiclesInFleetCommandOutput["vehicles"]>[number]
>(IoTFleetWiseClient, ListVehiclesInFleetCommand, "nextToken", "nextToken", "maxResults", "vehicles");
