// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  ListSessionsCommand,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
} from "../commands/ListSessionsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSessions: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSessionsCommandOutput, NonNullable<ListSessionsCommandOutput["sessionSummaries"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
  NonNullable<ListSessionsCommandOutput["sessionSummaries"]>[number]
>(BedrockAgentCoreClient, ListSessionsCommand, "nextToken", "nextToken", "maxResults", "sessionSummaries");
