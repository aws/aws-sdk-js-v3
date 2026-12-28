// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListBotsCommand, ListBotsCommandInput, ListBotsCommandOutput } from "../commands/ListBotsCommand";
import { WickrClient } from "../WickrClient";
import type { WickrPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBots: (
  config: WickrPaginationConfiguration,
  input: ListBotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBotsCommandOutput, NonNullable<ListBotsCommandOutput["bots"]>[number]> = createPaginator<
  WickrPaginationConfiguration,
  ListBotsCommandInput,
  ListBotsCommandOutput,
  NonNullable<ListBotsCommandOutput["bots"]>[number]
>(WickrClient, ListBotsCommand, "nextToken", "nextToken", "maxResults", "bots");
