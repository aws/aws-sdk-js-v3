// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatabasesCommand,
  ListDatabasesCommandInput,
  ListDatabasesCommandOutput,
} from "../commands/ListDatabasesCommand";
import { SsmSapClient } from "../SsmSapClient";
import type { SsmSapPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatabases: (
  config: SsmSapPaginationConfiguration,
  input: ListDatabasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatabasesCommandOutput, NonNullable<ListDatabasesCommandOutput["Databases"]>[number]> = createPaginator<
  SsmSapPaginationConfiguration,
  ListDatabasesCommandInput,
  ListDatabasesCommandOutput,
  NonNullable<ListDatabasesCommandOutput["Databases"]>[number]
>(SsmSapClient, ListDatabasesCommand, "NextToken", "NextToken", "MaxResults", "Databases");
