// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchAgentStatusesCommand,
  SearchAgentStatusesCommandInput,
  SearchAgentStatusesCommandOutput,
} from "../commands/SearchAgentStatusesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchAgentStatuses: (
  config: ConnectPaginationConfiguration,
  input: SearchAgentStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAgentStatusesCommandOutput, NonNullable<SearchAgentStatusesCommandOutput["AgentStatuses"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchAgentStatusesCommandInput,
  SearchAgentStatusesCommandOutput,
  NonNullable<SearchAgentStatusesCommandOutput["AgentStatuses"]>[number]
>(ConnectClient, SearchAgentStatusesCommand, "NextToken", "NextToken", "MaxResults", "AgentStatuses");
