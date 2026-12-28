// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentStatusesCommand,
  ListAgentStatusesCommandInput,
  ListAgentStatusesCommandOutput,
} from "../commands/ListAgentStatusesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentStatuses: (
  config: ConnectPaginationConfiguration,
  input: ListAgentStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentStatusesCommandOutput, NonNullable<ListAgentStatusesCommandOutput["AgentStatusSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListAgentStatusesCommandInput,
  ListAgentStatusesCommandOutput,
  NonNullable<ListAgentStatusesCommandOutput["AgentStatusSummaryList"]>[number]
>(ConnectClient, ListAgentStatusesCommand, "NextToken", "NextToken", "MaxResults", "AgentStatusSummaryList");
