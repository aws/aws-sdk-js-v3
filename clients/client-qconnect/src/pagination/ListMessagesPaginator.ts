// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMessagesCommand,
  ListMessagesCommandInput,
  ListMessagesCommandOutput,
} from "../commands/ListMessagesCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMessages: (
  config: QConnectPaginationConfiguration,
  input: ListMessagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMessagesCommandOutput, NonNullable<ListMessagesCommandOutput["messages"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListMessagesCommandInput,
  ListMessagesCommandOutput,
  NonNullable<ListMessagesCommandOutput["messages"]>[number]
>(QConnectClient, ListMessagesCommand, "nextToken", "nextToken", "maxResults", "messages");
