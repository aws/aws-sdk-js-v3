// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLineageEventsCommand,
  ListLineageEventsCommandInput,
  ListLineageEventsCommandOutput,
} from "../commands/ListLineageEventsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLineageEvents: (
  config: DataZonePaginationConfiguration,
  input: ListLineageEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLineageEventsCommandOutput, NonNullable<ListLineageEventsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListLineageEventsCommandInput,
  ListLineageEventsCommandOutput,
  NonNullable<ListLineageEventsCommandOutput["items"]>[number]
>(DataZoneClient, ListLineageEventsCommand, "nextToken", "nextToken", "maxResults", "items");
