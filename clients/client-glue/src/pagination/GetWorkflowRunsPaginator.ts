// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetWorkflowRunsCommand,
  GetWorkflowRunsCommandInput,
  GetWorkflowRunsCommandOutput,
} from "../commands/GetWorkflowRunsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetWorkflowRuns: (
  config: GluePaginationConfiguration,
  input: GetWorkflowRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetWorkflowRunsCommandOutput, NonNullable<GetWorkflowRunsCommandOutput["Runs"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  GetWorkflowRunsCommandInput,
  GetWorkflowRunsCommandOutput,
  NonNullable<GetWorkflowRunsCommandOutput["Runs"]>[number]
>(GlueClient, GetWorkflowRunsCommand, "NextToken", "NextToken", "MaxResults", "Runs");
