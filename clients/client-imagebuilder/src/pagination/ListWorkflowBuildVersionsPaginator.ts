// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowBuildVersionsCommand,
  ListWorkflowBuildVersionsCommandInput,
  ListWorkflowBuildVersionsCommandOutput,
} from "../commands/ListWorkflowBuildVersionsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowBuildVersions: (
  config: ImagebuilderPaginationConfiguration,
  input: ListWorkflowBuildVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowBuildVersionsCommandOutput, NonNullable<ListWorkflowBuildVersionsCommandOutput["workflowSummaryList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListWorkflowBuildVersionsCommandInput,
  ListWorkflowBuildVersionsCommandOutput,
  NonNullable<ListWorkflowBuildVersionsCommandOutput["workflowSummaryList"]>[number]
>(ImagebuilderClient, ListWorkflowBuildVersionsCommand, "nextToken", "nextToken", "maxResults", "workflowSummaryList");
