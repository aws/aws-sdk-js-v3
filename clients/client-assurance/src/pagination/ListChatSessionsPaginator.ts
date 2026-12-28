// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListChatSessionsCommand,
  ListChatSessionsCommandInput,
  ListChatSessionsCommandOutput,
} from "../commands/ListChatSessionsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChatSessions: (
  config: AssurancePaginationConfiguration,
  input: ListChatSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChatSessionsCommandOutput, NonNullable<ListChatSessionsCommandOutput["sessions"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListChatSessionsCommandInput,
  ListChatSessionsCommandOutput,
  NonNullable<ListChatSessionsCommandOutput["sessions"]>[number]
>(AssuranceClient, ListChatSessionsCommand, "nextToken", "nextToken", "maxResults", "sessions");
