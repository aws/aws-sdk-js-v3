// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTablesCommand, ListTablesCommandInput, ListTablesCommandOutput } from "../commands/ListTablesCommand";
import { KeyspacesClient } from "../KeyspacesClient";
import type { KeyspacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTables: (
  config: KeyspacesPaginationConfiguration,
  input: ListTablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTablesCommandOutput, NonNullable<ListTablesCommandOutput["tables"]>[number]> = createPaginator<
  KeyspacesPaginationConfiguration,
  ListTablesCommandInput,
  ListTablesCommandOutput,
  NonNullable<ListTablesCommandOutput["tables"]>[number]
>(KeyspacesClient, ListTablesCommand, "nextToken", "nextToken", "maxResults", "tables");
