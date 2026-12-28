// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListConfiguredTablesCommand,
  ListConfiguredTablesCommandInput,
  ListConfiguredTablesCommandOutput,
} from "../commands/ListConfiguredTablesCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfiguredTables: (
  config: CleanRoomsPaginationConfiguration,
  input: ListConfiguredTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfiguredTablesCommandOutput, NonNullable<ListConfiguredTablesCommandOutput["configuredTableSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListConfiguredTablesCommandInput,
  ListConfiguredTablesCommandOutput,
  NonNullable<ListConfiguredTablesCommandOutput["configuredTableSummaries"]>[number]
>(CleanRoomsClient, ListConfiguredTablesCommand, "nextToken", "nextToken", "maxResults", "configuredTableSummaries");
