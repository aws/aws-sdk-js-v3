// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowsCommand,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
} from "../commands/ListWorkflowsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflows: (
  config: OmicsPaginationConfiguration,
  input: ListWorkflowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowsCommandOutput, NonNullable<ListWorkflowsCommandOutput["items"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
  NonNullable<ListWorkflowsCommandOutput["items"]>[number]
>(OmicsClient, ListWorkflowsCommand, "startingToken", "nextToken", "maxResults", "items");
