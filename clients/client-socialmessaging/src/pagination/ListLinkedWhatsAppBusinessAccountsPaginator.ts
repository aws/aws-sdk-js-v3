// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLinkedWhatsAppBusinessAccountsCommand,
  ListLinkedWhatsAppBusinessAccountsCommandInput,
  ListLinkedWhatsAppBusinessAccountsCommandOutput,
} from "../commands/ListLinkedWhatsAppBusinessAccountsCommand";
import { SocialMessagingClient } from "../SocialMessagingClient";
import type { SocialMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLinkedWhatsAppBusinessAccounts: (
  config: SocialMessagingPaginationConfiguration,
  input: ListLinkedWhatsAppBusinessAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLinkedWhatsAppBusinessAccountsCommandOutput, NonNullable<ListLinkedWhatsAppBusinessAccountsCommandOutput["linkedAccounts"]>[number]> = createPaginator<
  SocialMessagingPaginationConfiguration,
  ListLinkedWhatsAppBusinessAccountsCommandInput,
  ListLinkedWhatsAppBusinessAccountsCommandOutput,
  NonNullable<ListLinkedWhatsAppBusinessAccountsCommandOutput["linkedAccounts"]>[number]
>(SocialMessagingClient, ListLinkedWhatsAppBusinessAccountsCommand, "nextToken", "nextToken", "maxResults", "linkedAccounts");
