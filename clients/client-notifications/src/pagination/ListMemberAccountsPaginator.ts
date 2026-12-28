// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMemberAccountsCommand,
  ListMemberAccountsCommandInput,
  ListMemberAccountsCommandOutput,
} from "../commands/ListMemberAccountsCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemberAccounts: (
  config: NotificationsPaginationConfiguration,
  input: ListMemberAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMemberAccountsCommandOutput, NonNullable<ListMemberAccountsCommandOutput["memberAccounts"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListMemberAccountsCommandInput,
  ListMemberAccountsCommandOutput,
  NonNullable<ListMemberAccountsCommandOutput["memberAccounts"]>[number]
>(NotificationsClient, ListMemberAccountsCommand, "nextToken", "nextToken", "maxResults", "memberAccounts");
