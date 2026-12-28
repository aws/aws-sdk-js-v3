// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListLexBotsCommand, ListLexBotsCommandInput, ListLexBotsCommandOutput } from "../commands/ListLexBotsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLexBots: (
  config: ConnectPaginationConfiguration,
  input: ListLexBotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLexBotsCommandOutput, NonNullable<ListLexBotsCommandOutput["LexBots"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListLexBotsCommandInput,
  ListLexBotsCommandOutput,
  NonNullable<ListLexBotsCommandOutput["LexBots"]>[number]
>(ConnectClient, ListLexBotsCommand, "NextToken", "NextToken", "MaxResults", "LexBots");
