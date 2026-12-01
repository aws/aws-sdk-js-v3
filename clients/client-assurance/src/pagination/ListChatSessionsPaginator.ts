// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListChatSessionsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListChatSessionsCommandInput,
  ListChatSessionsCommandOutput
>(AssuranceClient, ListChatSessionsCommand, "nextToken", "nextToken", "maxResults");
