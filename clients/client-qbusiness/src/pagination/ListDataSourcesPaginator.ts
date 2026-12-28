// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSourcesCommand,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
} from "../commands/ListDataSourcesCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSources: (
  config: QBusinessPaginationConfiguration,
  input: ListDataSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSourcesCommandOutput, NonNullable<ListDataSourcesCommandOutput["dataSources"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
  NonNullable<ListDataSourcesCommandOutput["dataSources"]>[number]
>(QBusinessClient, ListDataSourcesCommand, "nextToken", "nextToken", "maxResults", "dataSources");
