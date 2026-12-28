// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  GetChatMessagesCommand,
  GetChatMessagesCommandInput,
  GetChatMessagesCommandOutput,
} from "../commands/GetChatMessagesCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetChatMessages: (
  config: AssurancePaginationConfiguration,
  input: GetChatMessagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetChatMessagesCommandOutput, NonNullable<GetChatMessagesCommandOutput["messages"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  GetChatMessagesCommandInput,
  GetChatMessagesCommandOutput,
  NonNullable<GetChatMessagesCommandOutput["messages"]>[number]
>(AssuranceClient, GetChatMessagesCommand, "nextToken", "nextToken", "maxResults", "messages");
