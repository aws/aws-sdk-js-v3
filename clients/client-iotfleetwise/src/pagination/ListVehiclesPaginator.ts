// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVehiclesCommand,
  ListVehiclesCommandInput,
  ListVehiclesCommandOutput,
} from "../commands/ListVehiclesCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVehicles: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListVehiclesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVehiclesCommandOutput, NonNullable<ListVehiclesCommandOutput["vehicleSummaries"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListVehiclesCommandInput,
  ListVehiclesCommandOutput,
  NonNullable<ListVehiclesCommandOutput["vehicleSummaries"]>[number]
>(IoTFleetWiseClient, ListVehiclesCommand, "nextToken", "nextToken", "maxResults", "vehicleSummaries");
