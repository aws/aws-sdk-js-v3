// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowsCommand,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
} from "../commands/ListWorkflowsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflows: (
  config: GluePaginationConfiguration,
  input: ListWorkflowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowsCommandOutput, NonNullable<ListWorkflowsCommandOutput["Workflows"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
  NonNullable<ListWorkflowsCommandOutput["Workflows"]>[number]
>(GlueClient, ListWorkflowsCommand, "NextToken", "NextToken", "MaxResults", "Workflows");
