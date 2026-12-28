// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListAgentActionGroupsCommand,
  ListAgentActionGroupsCommandInput,
  ListAgentActionGroupsCommandOutput,
} from "../commands/ListAgentActionGroupsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentActionGroups: (
  config: BedrockAgentPaginationConfiguration,
  input: ListAgentActionGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentActionGroupsCommandOutput, NonNullable<ListAgentActionGroupsCommandOutput["actionGroupSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListAgentActionGroupsCommandInput,
  ListAgentActionGroupsCommandOutput,
  NonNullable<ListAgentActionGroupsCommandOutput["actionGroupSummaries"]>[number]
>(BedrockAgentClient, ListAgentActionGroupsCommand, "nextToken", "nextToken", "maxResults", "actionGroupSummaries");
