// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOpenWorkflowExecutionsCommand,
  ListOpenWorkflowExecutionsCommandInput,
  ListOpenWorkflowExecutionsCommandOutput,
} from "../commands/ListOpenWorkflowExecutionsCommand";
import { SWFClient } from "../SWFClient";
import type { SWFPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOpenWorkflowExecutions: (
  config: SWFPaginationConfiguration,
  input: ListOpenWorkflowExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOpenWorkflowExecutionsCommandOutput, NonNullable<ListOpenWorkflowExecutionsCommandOutput["executionInfos"]>[number]> = createPaginator<
  SWFPaginationConfiguration,
  ListOpenWorkflowExecutionsCommandInput,
  ListOpenWorkflowExecutionsCommandOutput,
  NonNullable<ListOpenWorkflowExecutionsCommandOutput["executionInfos"]>[number]
>(SWFClient, ListOpenWorkflowExecutionsCommand, "nextPageToken", "nextPageToken", "maximumPageSize", "executionInfos");
