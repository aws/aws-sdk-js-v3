// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListIntermediateTablesCommand,
  ListIntermediateTablesCommandInput,
  ListIntermediateTablesCommandOutput,
} from "../commands/ListIntermediateTablesCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntermediateTables: (
  config: CleanRoomsPaginationConfiguration,
  input: ListIntermediateTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntermediateTablesCommandOutput, NonNullable<ListIntermediateTablesCommandOutput["intermediateTableSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListIntermediateTablesCommandInput,
  ListIntermediateTablesCommandOutput,
  NonNullable<ListIntermediateTablesCommandOutput["intermediateTableSummaries"]>[number]
>(CleanRoomsClient, ListIntermediateTablesCommand, "nextToken", "nextToken", "maxResults", "intermediateTableSummaries");
