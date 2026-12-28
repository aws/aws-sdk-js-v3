// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFleetsCommand, ListFleetsCommandInput, ListFleetsCommandOutput } from "../commands/ListFleetsCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFleets: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListFleetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFleetsCommandOutput, NonNullable<ListFleetsCommandOutput["fleetSummaries"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListFleetsCommandInput,
  ListFleetsCommandOutput,
  NonNullable<ListFleetsCommandOutput["fleetSummaries"]>[number]
>(IoTFleetWiseClient, ListFleetsCommand, "nextToken", "nextToken", "maxResults", "fleetSummaries");
