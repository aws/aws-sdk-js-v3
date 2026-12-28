// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSourceRunsCommand,
  ListDataSourceRunsCommandInput,
  ListDataSourceRunsCommandOutput,
} from "../commands/ListDataSourceRunsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSourceRuns: (
  config: DataZonePaginationConfiguration,
  input: ListDataSourceRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSourceRunsCommandOutput, NonNullable<ListDataSourceRunsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListDataSourceRunsCommandInput,
  ListDataSourceRunsCommandOutput,
  NonNullable<ListDataSourceRunsCommandOutput["items"]>[number]
>(DataZoneClient, ListDataSourceRunsCommand, "nextToken", "nextToken", "maxResults", "items");
