// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchFlowsCommand, SearchFlowsCommandInput, SearchFlowsCommandOutput } from "../commands/SearchFlowsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchFlows: (
  config: QuickSightPaginationConfiguration,
  input: SearchFlowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchFlowsCommandOutput, NonNullable<SearchFlowsCommandOutput["FlowSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchFlowsCommandInput,
  SearchFlowsCommandOutput,
  NonNullable<SearchFlowsCommandOutput["FlowSummaryList"]>[number]
>(QuickSightClient, SearchFlowsCommand, "NextToken", "NextToken", "MaxResults", "FlowSummaryList");
