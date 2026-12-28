// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEmailContactsCommand,
  ListEmailContactsCommandInput,
  ListEmailContactsCommandOutput,
} from "../commands/ListEmailContactsCommand";
import { NotificationsContactsClient } from "../NotificationsContactsClient";
import type { NotificationsContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEmailContacts: (
  config: NotificationsContactsPaginationConfiguration,
  input: ListEmailContactsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEmailContactsCommandOutput, NonNullable<ListEmailContactsCommandOutput["emailContacts"]>[number]> = createPaginator<
  NotificationsContactsPaginationConfiguration,
  ListEmailContactsCommandInput,
  ListEmailContactsCommandOutput,
  NonNullable<ListEmailContactsCommandOutput["emailContacts"]>[number]
>(NotificationsContactsClient, ListEmailContactsCommand, "nextToken", "nextToken", "maxResults", "emailContacts");
