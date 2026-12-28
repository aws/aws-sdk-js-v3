// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMatchingWorkflowsCommand,
  ListMatchingWorkflowsCommandInput,
  ListMatchingWorkflowsCommandOutput,
} from "../commands/ListMatchingWorkflowsCommand";
import { EntityResolutionClient } from "../EntityResolutionClient";
import type { EntityResolutionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMatchingWorkflows: (
  config: EntityResolutionPaginationConfiguration,
  input: ListMatchingWorkflowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMatchingWorkflowsCommandOutput, NonNullable<ListMatchingWorkflowsCommandOutput["workflowSummaries"]>[number]> = createPaginator<
  EntityResolutionPaginationConfiguration,
  ListMatchingWorkflowsCommandInput,
  ListMatchingWorkflowsCommandOutput,
  NonNullable<ListMatchingWorkflowsCommandOutput["workflowSummaries"]>[number]
>(EntityResolutionClient, ListMatchingWorkflowsCommand, "nextToken", "nextToken", "maxResults", "workflowSummaries");
