// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowRunsCommand,
  ListWorkflowRunsCommandInput,
  ListWorkflowRunsCommandOutput,
} from "../commands/ListWorkflowRunsCommand";
import { MWAAServerlessClient } from "../MWAAServerlessClient";
import type { MWAAServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowRuns: (
  config: MWAAServerlessPaginationConfiguration,
  input: ListWorkflowRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowRunsCommandOutput, NonNullable<ListWorkflowRunsCommandOutput["WorkflowRuns"]>[number]> = createPaginator<
  MWAAServerlessPaginationConfiguration,
  ListWorkflowRunsCommandInput,
  ListWorkflowRunsCommandOutput,
  NonNullable<ListWorkflowRunsCommandOutput["WorkflowRuns"]>[number]
>(MWAAServerlessClient, ListWorkflowRunsCommand, "NextToken", "NextToken", "MaxResults", "WorkflowRuns");
