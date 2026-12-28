// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListProtectedQueriesCommand,
  ListProtectedQueriesCommandInput,
  ListProtectedQueriesCommandOutput,
} from "../commands/ListProtectedQueriesCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProtectedQueries: (
  config: CleanRoomsPaginationConfiguration,
  input: ListProtectedQueriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProtectedQueriesCommandOutput, NonNullable<ListProtectedQueriesCommandOutput["protectedQueries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListProtectedQueriesCommandInput,
  ListProtectedQueriesCommandOutput,
  NonNullable<ListProtectedQueriesCommandOutput["protectedQueries"]>[number]
>(CleanRoomsClient, ListProtectedQueriesCommand, "nextToken", "nextToken", "maxResults", "protectedQueries");
