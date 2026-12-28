// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentSpacesCommand,
  ListAgentSpacesCommandInput,
  ListAgentSpacesCommandOutput,
} from "../commands/ListAgentSpacesCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentSpaces: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListAgentSpacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentSpacesCommandOutput, NonNullable<ListAgentSpacesCommandOutput["agentSpaces"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListAgentSpacesCommandInput,
  ListAgentSpacesCommandOutput,
  NonNullable<ListAgentSpacesCommandOutput["agentSpaces"]>[number]
>(DevOpsAgentClient, ListAgentSpacesCommand, "nextToken", "nextToken", "maxResults", "agentSpaces");
