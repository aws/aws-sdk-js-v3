// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListActorMessagesCommand,
  ListActorMessagesCommandInput,
  ListActorMessagesCommandOutput,
} from "../commands/ListActorMessagesCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActorMessages: (
  config: SecurityAgentPaginationConfiguration,
  input: ListActorMessagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActorMessagesCommandOutput, NonNullable<ListActorMessagesCommandOutput["messages"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListActorMessagesCommandInput,
  ListActorMessagesCommandOutput,
  NonNullable<ListActorMessagesCommandOutput["messages"]>[number]
>(SecurityAgentClient, ListActorMessagesCommand, "nextToken", "nextToken", "maxResults", "messages");
