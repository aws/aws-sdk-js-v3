// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListBotsCommand, ListBotsCommandInput, ListBotsCommandOutput } from "../commands/ListBotsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBots: (
  config: ConnectPaginationConfiguration,
  input: ListBotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBotsCommandOutput, NonNullable<ListBotsCommandOutput["LexBots"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListBotsCommandInput,
  ListBotsCommandOutput,
  NonNullable<ListBotsCommandOutput["LexBots"]>[number]
>(ConnectClient, ListBotsCommand, "NextToken", "NextToken", "MaxResults", "LexBots");
