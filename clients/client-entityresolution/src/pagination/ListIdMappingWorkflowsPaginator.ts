// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIdMappingWorkflowsCommand,
  ListIdMappingWorkflowsCommandInput,
  ListIdMappingWorkflowsCommandOutput,
} from "../commands/ListIdMappingWorkflowsCommand";
import { EntityResolutionClient } from "../EntityResolutionClient";
import type { EntityResolutionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdMappingWorkflows: (
  config: EntityResolutionPaginationConfiguration,
  input: ListIdMappingWorkflowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdMappingWorkflowsCommandOutput, NonNullable<ListIdMappingWorkflowsCommandOutput["workflowSummaries"]>[number]> = createPaginator<
  EntityResolutionPaginationConfiguration,
  ListIdMappingWorkflowsCommandInput,
  ListIdMappingWorkflowsCommandOutput,
  NonNullable<ListIdMappingWorkflowsCommandOutput["workflowSummaries"]>[number]
>(EntityResolutionClient, ListIdMappingWorkflowsCommand, "nextToken", "nextToken", "maxResults", "workflowSummaries");
