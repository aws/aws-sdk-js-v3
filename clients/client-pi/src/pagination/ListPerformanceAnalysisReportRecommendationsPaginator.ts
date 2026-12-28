// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPerformanceAnalysisReportRecommendationsCommand,
  ListPerformanceAnalysisReportRecommendationsCommandInput,
  ListPerformanceAnalysisReportRecommendationsCommandOutput,
} from "../commands/ListPerformanceAnalysisReportRecommendationsCommand";
import { PIClient } from "../PIClient";
import type { PIPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPerformanceAnalysisReportRecommendations: (
  config: PIPaginationConfiguration,
  input: ListPerformanceAnalysisReportRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPerformanceAnalysisReportRecommendationsCommandOutput, NonNullable<ListPerformanceAnalysisReportRecommendationsCommandOutput["Recommendations"]>[number]> = createPaginator<
  PIPaginationConfiguration,
  ListPerformanceAnalysisReportRecommendationsCommandInput,
  ListPerformanceAnalysisReportRecommendationsCommandOutput,
  NonNullable<ListPerformanceAnalysisReportRecommendationsCommandOutput["Recommendations"]>[number]
>(PIClient, ListPerformanceAnalysisReportRecommendationsCommand, "NextToken", "NextToken", "MaxResults", "Recommendations");
