// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStagingAccountsCommand,
  ListStagingAccountsCommandInput,
  ListStagingAccountsCommandOutput,
} from "../commands/ListStagingAccountsCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStagingAccounts: (
  config: DrsPaginationConfiguration,
  input: ListStagingAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStagingAccountsCommandOutput, NonNullable<ListStagingAccountsCommandOutput["accounts"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  ListStagingAccountsCommandInput,
  ListStagingAccountsCommandOutput,
  NonNullable<ListStagingAccountsCommandOutput["accounts"]>[number]
>(DrsClient, ListStagingAccountsCommand, "nextToken", "nextToken", "maxResults", "accounts");
