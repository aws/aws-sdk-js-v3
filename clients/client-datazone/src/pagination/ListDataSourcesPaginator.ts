// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSourcesCommand,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
} from "../commands/ListDataSourcesCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSources: (
  config: DataZonePaginationConfiguration,
  input: ListDataSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSourcesCommandOutput, NonNullable<ListDataSourcesCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
  NonNullable<ListDataSourcesCommandOutput["items"]>[number]
>(DataZoneClient, ListDataSourcesCommand, "nextToken", "nextToken", "maxResults", "items");
