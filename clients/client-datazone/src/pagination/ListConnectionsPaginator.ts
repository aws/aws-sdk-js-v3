// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectionsCommand,
  ListConnectionsCommandInput,
  ListConnectionsCommandOutput,
} from "../commands/ListConnectionsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnections: (
  config: DataZonePaginationConfiguration,
  input: ListConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectionsCommandOutput, NonNullable<ListConnectionsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListConnectionsCommandInput,
  ListConnectionsCommandOutput,
  NonNullable<ListConnectionsCommandOutput["items"]>[number]
>(DataZoneClient, ListConnectionsCommand, "nextToken", "nextToken", "maxResults", "items");
