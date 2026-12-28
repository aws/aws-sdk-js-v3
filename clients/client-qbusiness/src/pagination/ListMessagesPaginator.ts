// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMessagesCommand,
  ListMessagesCommandInput,
  ListMessagesCommandOutput,
} from "../commands/ListMessagesCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMessages: (
  config: QBusinessPaginationConfiguration,
  input: ListMessagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMessagesCommandOutput, NonNullable<ListMessagesCommandOutput["messages"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListMessagesCommandInput,
  ListMessagesCommandOutput,
  NonNullable<ListMessagesCommandOutput["messages"]>[number]
>(QBusinessClient, ListMessagesCommand, "nextToken", "nextToken", "maxResults", "messages");
