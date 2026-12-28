// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLocationsCommand,
  ListLocationsCommandInput,
  ListLocationsCommandOutput,
} from "../commands/ListLocationsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLocations: (
  config: GameLiftPaginationConfiguration,
  input: ListLocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLocationsCommandOutput, NonNullable<ListLocationsCommandOutput["Locations"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListLocationsCommandInput,
  ListLocationsCommandOutput,
  NonNullable<ListLocationsCommandOutput["Locations"]>[number]
>(GameLiftClient, ListLocationsCommand, "NextToken", "NextToken", "Limit", "Locations");
