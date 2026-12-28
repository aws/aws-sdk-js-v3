// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowDefinitionsCommand,
  ListWorkflowDefinitionsCommandInput,
  ListWorkflowDefinitionsCommandOutput,
} from "../commands/ListWorkflowDefinitionsCommand";
import { NovaActClient } from "../NovaActClient";
import type { NovaActPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowDefinitions: (
  config: NovaActPaginationConfiguration,
  input: ListWorkflowDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowDefinitionsCommandOutput, NonNullable<ListWorkflowDefinitionsCommandOutput["workflowDefinitionSummaries"]>[number]> = createPaginator<
  NovaActPaginationConfiguration,
  ListWorkflowDefinitionsCommandInput,
  ListWorkflowDefinitionsCommandOutput,
  NonNullable<ListWorkflowDefinitionsCommandOutput["workflowDefinitionSummaries"]>[number]
>(NovaActClient, ListWorkflowDefinitionsCommand, "nextToken", "nextToken", "maxResults", "workflowDefinitionSummaries");
