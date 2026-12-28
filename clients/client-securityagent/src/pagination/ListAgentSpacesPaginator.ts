// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentSpacesCommand,
  ListAgentSpacesCommandInput,
  ListAgentSpacesCommandOutput,
} from "../commands/ListAgentSpacesCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentSpaces: (
  config: SecurityAgentPaginationConfiguration,
  input: ListAgentSpacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentSpacesCommandOutput, NonNullable<ListAgentSpacesCommandOutput["agentSpaceSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListAgentSpacesCommandInput,
  ListAgentSpacesCommandOutput,
  NonNullable<ListAgentSpacesCommandOutput["agentSpaceSummaries"]>[number]
>(SecurityAgentClient, ListAgentSpacesCommand, "nextToken", "nextToken", "maxResults", "agentSpaceSummaries");
