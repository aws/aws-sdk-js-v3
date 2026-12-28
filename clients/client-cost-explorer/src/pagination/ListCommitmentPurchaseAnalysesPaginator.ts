// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCommitmentPurchaseAnalysesCommand,
  ListCommitmentPurchaseAnalysesCommandInput,
  ListCommitmentPurchaseAnalysesCommandOutput,
} from "../commands/ListCommitmentPurchaseAnalysesCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCommitmentPurchaseAnalyses: (
  config: CostExplorerPaginationConfiguration,
  input: ListCommitmentPurchaseAnalysesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCommitmentPurchaseAnalysesCommandOutput, NonNullable<ListCommitmentPurchaseAnalysesCommandOutput["AnalysisSummaryList"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  ListCommitmentPurchaseAnalysesCommandInput,
  ListCommitmentPurchaseAnalysesCommandOutput,
  NonNullable<ListCommitmentPurchaseAnalysesCommandOutput["AnalysisSummaryList"]>[number]
>(CostExplorerClient, ListCommitmentPurchaseAnalysesCommand, "NextPageToken", "NextPageToken", "PageSize", "AnalysisSummaryList");
