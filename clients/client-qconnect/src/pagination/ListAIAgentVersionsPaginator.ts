// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAIAgentVersionsCommand,
  ListAIAgentVersionsCommandInput,
  ListAIAgentVersionsCommandOutput,
} from "../commands/ListAIAgentVersionsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAIAgentVersions: (
  config: QConnectPaginationConfiguration,
  input: ListAIAgentVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAIAgentVersionsCommandOutput, NonNullable<ListAIAgentVersionsCommandOutput["aiAgentVersionSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListAIAgentVersionsCommandInput,
  ListAIAgentVersionsCommandOutput,
  NonNullable<ListAIAgentVersionsCommandOutput["aiAgentVersionSummaries"]>[number]
>(QConnectClient, ListAIAgentVersionsCommand, "nextToken", "nextToken", "maxResults", "aiAgentVersionSummaries");
