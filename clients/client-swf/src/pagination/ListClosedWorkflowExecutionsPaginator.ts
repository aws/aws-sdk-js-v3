// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClosedWorkflowExecutionsCommand,
  ListClosedWorkflowExecutionsCommandInput,
  ListClosedWorkflowExecutionsCommandOutput,
} from "../commands/ListClosedWorkflowExecutionsCommand";
import { SWFClient } from "../SWFClient";
import type { SWFPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClosedWorkflowExecutions: (
  config: SWFPaginationConfiguration,
  input: ListClosedWorkflowExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClosedWorkflowExecutionsCommandOutput, NonNullable<ListClosedWorkflowExecutionsCommandOutput["executionInfos"]>[number]> = createPaginator<
  SWFPaginationConfiguration,
  ListClosedWorkflowExecutionsCommandInput,
  ListClosedWorkflowExecutionsCommandOutput,
  NonNullable<ListClosedWorkflowExecutionsCommandOutput["executionInfos"]>[number]
>(SWFClient, ListClosedWorkflowExecutionsCommand, "nextPageToken", "nextPageToken", "maximumPageSize", "executionInfos");
