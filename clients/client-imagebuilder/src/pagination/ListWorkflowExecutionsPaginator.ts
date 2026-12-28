// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowExecutionsCommand,
  ListWorkflowExecutionsCommandInput,
  ListWorkflowExecutionsCommandOutput,
} from "../commands/ListWorkflowExecutionsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowExecutions: (
  config: ImagebuilderPaginationConfiguration,
  input: ListWorkflowExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowExecutionsCommandOutput, NonNullable<ListWorkflowExecutionsCommandOutput["workflowExecutions"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListWorkflowExecutionsCommandInput,
  ListWorkflowExecutionsCommandOutput,
  NonNullable<ListWorkflowExecutionsCommandOutput["workflowExecutions"]>[number]
>(ImagebuilderClient, ListWorkflowExecutionsCommand, "nextToken", "nextToken", "maxResults", "workflowExecutions");
