// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFleetsCommand, ListFleetsCommandInput, ListFleetsCommandOutput } from "../commands/ListFleetsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFleets: (
  config: DeadlinePaginationConfiguration,
  input: ListFleetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFleetsCommandOutput, NonNullable<ListFleetsCommandOutput["fleets"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListFleetsCommandInput,
  ListFleetsCommandOutput,
  NonNullable<ListFleetsCommandOutput["fleets"]>[number]
>(DeadlineClient, ListFleetsCommand, "nextToken", "nextToken", "maxResults", "fleets");
