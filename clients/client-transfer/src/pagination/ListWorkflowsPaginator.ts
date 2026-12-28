// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowsCommand,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
} from "../commands/ListWorkflowsCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflows: (
  config: TransferPaginationConfiguration,
  input: ListWorkflowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowsCommandOutput, NonNullable<ListWorkflowsCommandOutput["Workflows"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
  NonNullable<ListWorkflowsCommandOutput["Workflows"]>[number]
>(TransferClient, ListWorkflowsCommand, "NextToken", "NextToken", "MaxResults", "Workflows");
