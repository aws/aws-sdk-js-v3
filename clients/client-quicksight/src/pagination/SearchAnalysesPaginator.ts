// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchAnalysesCommand,
  SearchAnalysesCommandInput,
  SearchAnalysesCommandOutput,
} from "../commands/SearchAnalysesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchAnalyses: (
  config: QuickSightPaginationConfiguration,
  input: SearchAnalysesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAnalysesCommandOutput, NonNullable<SearchAnalysesCommandOutput["AnalysisSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchAnalysesCommandInput,
  SearchAnalysesCommandOutput,
  NonNullable<SearchAnalysesCommandOutput["AnalysisSummaryList"]>[number]
>(QuickSightClient, SearchAnalysesCommand, "NextToken", "NextToken", "MaxResults", "AnalysisSummaryList");
