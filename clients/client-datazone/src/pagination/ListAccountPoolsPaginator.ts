// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountPoolsCommand,
  ListAccountPoolsCommandInput,
  ListAccountPoolsCommandOutput,
} from "../commands/ListAccountPoolsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountPools: (
  config: DataZonePaginationConfiguration,
  input: ListAccountPoolsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountPoolsCommandOutput, NonNullable<ListAccountPoolsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListAccountPoolsCommandInput,
  ListAccountPoolsCommandOutput,
  NonNullable<ListAccountPoolsCommandOutput["items"]>[number]
>(DataZoneClient, ListAccountPoolsCommand, "nextToken", "nextToken", "maxResults", "items");
