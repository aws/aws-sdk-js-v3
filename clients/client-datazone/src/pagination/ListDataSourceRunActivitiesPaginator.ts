// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSourceRunActivitiesCommand,
  ListDataSourceRunActivitiesCommandInput,
  ListDataSourceRunActivitiesCommandOutput,
} from "../commands/ListDataSourceRunActivitiesCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSourceRunActivities: (
  config: DataZonePaginationConfiguration,
  input: ListDataSourceRunActivitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSourceRunActivitiesCommandOutput, NonNullable<ListDataSourceRunActivitiesCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListDataSourceRunActivitiesCommandInput,
  ListDataSourceRunActivitiesCommandOutput,
  NonNullable<ListDataSourceRunActivitiesCommandOutput["items"]>[number]
>(DataZoneClient, ListDataSourceRunActivitiesCommand, "nextToken", "nextToken", "maxResults", "items");
