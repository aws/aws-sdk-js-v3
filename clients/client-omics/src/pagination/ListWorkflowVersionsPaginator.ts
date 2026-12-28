// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowVersionsCommand,
  ListWorkflowVersionsCommandInput,
  ListWorkflowVersionsCommandOutput,
} from "../commands/ListWorkflowVersionsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowVersions: (
  config: OmicsPaginationConfiguration,
  input: ListWorkflowVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowVersionsCommandOutput, NonNullable<ListWorkflowVersionsCommandOutput["items"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListWorkflowVersionsCommandInput,
  ListWorkflowVersionsCommandOutput,
  NonNullable<ListWorkflowVersionsCommandOutput["items"]>[number]
>(OmicsClient, ListWorkflowVersionsCommand, "startingToken", "nextToken", "maxResults", "items");
