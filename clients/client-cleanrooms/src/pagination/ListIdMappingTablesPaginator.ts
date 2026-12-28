// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListIdMappingTablesCommand,
  ListIdMappingTablesCommandInput,
  ListIdMappingTablesCommandOutput,
} from "../commands/ListIdMappingTablesCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdMappingTables: (
  config: CleanRoomsPaginationConfiguration,
  input: ListIdMappingTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdMappingTablesCommandOutput, NonNullable<ListIdMappingTablesCommandOutput["idMappingTableSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListIdMappingTablesCommandInput,
  ListIdMappingTablesCommandOutput,
  NonNullable<ListIdMappingTablesCommandOutput["idMappingTableSummaries"]>[number]
>(CleanRoomsClient, ListIdMappingTablesCommand, "nextToken", "nextToken", "maxResults", "idMappingTableSummaries");
