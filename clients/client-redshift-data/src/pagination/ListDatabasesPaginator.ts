// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatabasesCommand,
  ListDatabasesCommandInput,
  ListDatabasesCommandOutput,
} from "../commands/ListDatabasesCommand";
import { RedshiftDataClient } from "../RedshiftDataClient";
import type { RedshiftDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatabases: (
  config: RedshiftDataPaginationConfiguration,
  input: ListDatabasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatabasesCommandOutput, NonNullable<ListDatabasesCommandOutput["Databases"]>[number]> = createPaginator<
  RedshiftDataPaginationConfiguration,
  ListDatabasesCommandInput,
  ListDatabasesCommandOutput,
  NonNullable<ListDatabasesCommandOutput["Databases"]>[number]
>(RedshiftDataClient, ListDatabasesCommand, "NextToken", "NextToken", "MaxResults", "Databases");
