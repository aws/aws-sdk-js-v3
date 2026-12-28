// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowRunsCommand,
  ListWorkflowRunsCommandInput,
  ListWorkflowRunsCommandOutput,
} from "../commands/ListWorkflowRunsCommand";
import { NovaActClient } from "../NovaActClient";
import type { NovaActPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowRuns: (
  config: NovaActPaginationConfiguration,
  input: ListWorkflowRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowRunsCommandOutput, NonNullable<ListWorkflowRunsCommandOutput["workflowRunSummaries"]>[number]> = createPaginator<
  NovaActPaginationConfiguration,
  ListWorkflowRunsCommandInput,
  ListWorkflowRunsCommandOutput,
  NonNullable<ListWorkflowRunsCommandOutput["workflowRunSummaries"]>[number]
>(NovaActClient, ListWorkflowRunsCommand, "nextToken", "nextToken", "maxResults", "workflowRunSummaries");
