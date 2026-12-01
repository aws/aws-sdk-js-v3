// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<GetChatMessagesCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  GetChatMessagesCommandInput,
  GetChatMessagesCommandOutput
>(AssuranceClient, GetChatMessagesCommand, "nextToken", "nextToken", "maxResults");
