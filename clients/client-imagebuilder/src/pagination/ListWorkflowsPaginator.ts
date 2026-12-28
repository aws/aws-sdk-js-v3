// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowsCommand,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
} from "../commands/ListWorkflowsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflows: (
  config: ImagebuilderPaginationConfiguration,
  input: ListWorkflowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowsCommandOutput, NonNullable<ListWorkflowsCommandOutput["workflowVersionList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
  NonNullable<ListWorkflowsCommandOutput["workflowVersionList"]>[number]
>(ImagebuilderClient, ListWorkflowsCommand, "nextToken", "nextToken", "maxResults", "workflowVersionList");
