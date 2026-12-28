// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowStepExecutionsCommand,
  ListWorkflowStepExecutionsCommandInput,
  ListWorkflowStepExecutionsCommandOutput,
} from "../commands/ListWorkflowStepExecutionsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowStepExecutions: (
  config: ImagebuilderPaginationConfiguration,
  input: ListWorkflowStepExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowStepExecutionsCommandOutput, NonNullable<ListWorkflowStepExecutionsCommandOutput["steps"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListWorkflowStepExecutionsCommandInput,
  ListWorkflowStepExecutionsCommandOutput,
  NonNullable<ListWorkflowStepExecutionsCommandOutput["steps"]>[number]
>(ImagebuilderClient, ListWorkflowStepExecutionsCommand, "nextToken", "nextToken", "maxResults", "steps");
