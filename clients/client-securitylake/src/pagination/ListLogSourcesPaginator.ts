// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLogSourcesCommand,
  ListLogSourcesCommandInput,
  ListLogSourcesCommandOutput,
} from "../commands/ListLogSourcesCommand";
import { SecurityLakeClient } from "../SecurityLakeClient";
import type { SecurityLakePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLogSources: (
  config: SecurityLakePaginationConfiguration,
  input: ListLogSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLogSourcesCommandOutput, NonNullable<ListLogSourcesCommandOutput["sources"]>[number]> = createPaginator<
  SecurityLakePaginationConfiguration,
  ListLogSourcesCommandInput,
  ListLogSourcesCommandOutput,
  NonNullable<ListLogSourcesCommandOutput["sources"]>[number]
>(SecurityLakeClient, ListLogSourcesCommand, "nextToken", "nextToken", "maxResults", "sources");
