// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetWorkflowExecutionHistoryCommand,
  GetWorkflowExecutionHistoryCommandInput,
  GetWorkflowExecutionHistoryCommandOutput,
} from "../commands/GetWorkflowExecutionHistoryCommand";
import { SWFClient } from "../SWFClient";
import type { SWFPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetWorkflowExecutionHistory: (
  config: SWFPaginationConfiguration,
  input: GetWorkflowExecutionHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetWorkflowExecutionHistoryCommandOutput, NonNullable<GetWorkflowExecutionHistoryCommandOutput["events"]>[number]> = createPaginator<
  SWFPaginationConfiguration,
  GetWorkflowExecutionHistoryCommandInput,
  GetWorkflowExecutionHistoryCommandOutput,
  NonNullable<GetWorkflowExecutionHistoryCommandOutput["events"]>[number]
>(SWFClient, GetWorkflowExecutionHistoryCommand, "nextPageToken", "nextPageToken", "maximumPageSize", "events");
