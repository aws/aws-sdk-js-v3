// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFleetsCommand, ListFleetsCommandInput, ListFleetsCommandOutput } from "../commands/ListFleetsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFleets: (
  config: GameLiftPaginationConfiguration,
  input: ListFleetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFleetsCommandOutput, NonNullable<ListFleetsCommandOutput["FleetIds"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListFleetsCommandInput,
  ListFleetsCommandOutput,
  NonNullable<ListFleetsCommandOutput["FleetIds"]>[number]
>(GameLiftClient, ListFleetsCommand, "NextToken", "NextToken", "Limit", "FleetIds");
