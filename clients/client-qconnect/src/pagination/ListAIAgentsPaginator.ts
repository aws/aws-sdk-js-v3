// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAIAgentsCommand,
  ListAIAgentsCommandInput,
  ListAIAgentsCommandOutput,
} from "../commands/ListAIAgentsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAIAgents: (
  config: QConnectPaginationConfiguration,
  input: ListAIAgentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAIAgentsCommandOutput, NonNullable<ListAIAgentsCommandOutput["aiAgentSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListAIAgentsCommandInput,
  ListAIAgentsCommandOutput,
  NonNullable<ListAIAgentsCommandOutput["aiAgentSummaries"]>[number]
>(QConnectClient, ListAIAgentsCommand, "nextToken", "nextToken", "maxResults", "aiAgentSummaries");
