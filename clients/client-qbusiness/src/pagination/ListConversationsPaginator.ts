// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConversationsCommand,
  ListConversationsCommandInput,
  ListConversationsCommandOutput,
} from "../commands/ListConversationsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConversations: (
  config: QBusinessPaginationConfiguration,
  input: ListConversationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConversationsCommandOutput, NonNullable<ListConversationsCommandOutput["conversations"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListConversationsCommandInput,
  ListConversationsCommandOutput,
  NonNullable<ListConversationsCommandOutput["conversations"]>[number]
>(QBusinessClient, ListConversationsCommand, "nextToken", "nextToken", "maxResults", "conversations");
