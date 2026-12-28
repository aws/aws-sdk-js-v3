// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AthenaClient } from "../AthenaClient";
import {
  ListDatabasesCommand,
  ListDatabasesCommandInput,
  ListDatabasesCommandOutput,
} from "../commands/ListDatabasesCommand";
import type { AthenaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatabases: (
  config: AthenaPaginationConfiguration,
  input: ListDatabasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatabasesCommandOutput, NonNullable<ListDatabasesCommandOutput["DatabaseList"]>[number]> = createPaginator<
  AthenaPaginationConfiguration,
  ListDatabasesCommandInput,
  ListDatabasesCommandOutput,
  NonNullable<ListDatabasesCommandOutput["DatabaseList"]>[number]
>(AthenaClient, ListDatabasesCommand, "NextToken", "NextToken", "MaxResults", "DatabaseList");
