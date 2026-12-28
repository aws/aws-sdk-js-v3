// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowVersionsCommand,
  ListWorkflowVersionsCommandInput,
  ListWorkflowVersionsCommandOutput,
} from "../commands/ListWorkflowVersionsCommand";
import { MWAAServerlessClient } from "../MWAAServerlessClient";
import type { MWAAServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowVersions: (
  config: MWAAServerlessPaginationConfiguration,
  input: ListWorkflowVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowVersionsCommandOutput, NonNullable<ListWorkflowVersionsCommandOutput["WorkflowVersions"]>[number]> = createPaginator<
  MWAAServerlessPaginationConfiguration,
  ListWorkflowVersionsCommandInput,
  ListWorkflowVersionsCommandOutput,
  NonNullable<ListWorkflowVersionsCommandOutput["WorkflowVersions"]>[number]
>(MWAAServerlessClient, ListWorkflowVersionsCommand, "NextToken", "NextToken", "MaxResults", "WorkflowVersions");
