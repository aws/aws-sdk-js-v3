// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCatalystClient } from "../CodeCatalystClient";
import {
  ListWorkflowRunsCommand,
  ListWorkflowRunsCommandInput,
  ListWorkflowRunsCommandOutput,
} from "../commands/ListWorkflowRunsCommand";
import type { CodeCatalystPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowRuns: (
  config: CodeCatalystPaginationConfiguration,
  input: ListWorkflowRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowRunsCommandOutput, NonNullable<ListWorkflowRunsCommandOutput["items"]>[number]> = createPaginator<
  CodeCatalystPaginationConfiguration,
  ListWorkflowRunsCommandInput,
  ListWorkflowRunsCommandOutput,
  NonNullable<ListWorkflowRunsCommandOutput["items"]>[number]
>(CodeCatalystClient, ListWorkflowRunsCommand, "nextToken", "nextToken", "maxResults", "items");
