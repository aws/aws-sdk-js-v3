// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAnalysesCommand,
  ListAnalysesCommandInput,
  ListAnalysesCommandOutput,
} from "../commands/ListAnalysesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalyses: (
  config: QuickSightPaginationConfiguration,
  input: ListAnalysesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnalysesCommandOutput, NonNullable<ListAnalysesCommandOutput["AnalysisSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListAnalysesCommandInput,
  ListAnalysesCommandOutput,
  NonNullable<ListAnalysesCommandOutput["AnalysisSummaryList"]>[number]
>(QuickSightClient, ListAnalysesCommand, "NextToken", "NextToken", "MaxResults", "AnalysisSummaryList");
