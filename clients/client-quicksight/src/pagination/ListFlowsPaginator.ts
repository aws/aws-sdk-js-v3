// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFlowsCommand, ListFlowsCommandInput, ListFlowsCommandOutput } from "../commands/ListFlowsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlows: (
  config: QuickSightPaginationConfiguration,
  input: ListFlowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowsCommandOutput, NonNullable<ListFlowsCommandOutput["FlowSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListFlowsCommandInput,
  ListFlowsCommandOutput,
  NonNullable<ListFlowsCommandOutput["FlowSummaryList"]>[number]
>(QuickSightClient, ListFlowsCommand, "NextToken", "NextToken", "MaxResults", "FlowSummaryList");
