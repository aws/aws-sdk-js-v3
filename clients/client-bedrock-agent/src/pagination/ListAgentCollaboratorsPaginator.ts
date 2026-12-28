// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListAgentCollaboratorsCommand,
  ListAgentCollaboratorsCommandInput,
  ListAgentCollaboratorsCommandOutput,
} from "../commands/ListAgentCollaboratorsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentCollaborators: (
  config: BedrockAgentPaginationConfiguration,
  input: ListAgentCollaboratorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentCollaboratorsCommandOutput, NonNullable<ListAgentCollaboratorsCommandOutput["agentCollaboratorSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListAgentCollaboratorsCommandInput,
  ListAgentCollaboratorsCommandOutput,
  NonNullable<ListAgentCollaboratorsCommandOutput["agentCollaboratorSummaries"]>[number]
>(BedrockAgentClient, ListAgentCollaboratorsCommand, "nextToken", "nextToken", "maxResults", "agentCollaboratorSummaries");
