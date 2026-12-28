// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLineageNodeHistoryCommand,
  ListLineageNodeHistoryCommandInput,
  ListLineageNodeHistoryCommandOutput,
} from "../commands/ListLineageNodeHistoryCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLineageNodeHistory: (
  config: DataZonePaginationConfiguration,
  input: ListLineageNodeHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLineageNodeHistoryCommandOutput, NonNullable<ListLineageNodeHistoryCommandOutput["nodes"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListLineageNodeHistoryCommandInput,
  ListLineageNodeHistoryCommandOutput,
  NonNullable<ListLineageNodeHistoryCommandOutput["nodes"]>[number]
>(DataZoneClient, ListLineageNodeHistoryCommand, "nextToken", "nextToken", "maxResults", "nodes");
