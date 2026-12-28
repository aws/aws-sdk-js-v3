// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetBundleExportJobsCommand,
  ListAssetBundleExportJobsCommandInput,
  ListAssetBundleExportJobsCommandOutput,
} from "../commands/ListAssetBundleExportJobsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetBundleExportJobs: (
  config: QuickSightPaginationConfiguration,
  input: ListAssetBundleExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetBundleExportJobsCommandOutput, NonNullable<ListAssetBundleExportJobsCommandOutput["AssetBundleExportJobSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListAssetBundleExportJobsCommandInput,
  ListAssetBundleExportJobsCommandOutput,
  NonNullable<ListAssetBundleExportJobsCommandOutput["AssetBundleExportJobSummaryList"]>[number]
>(QuickSightClient, ListAssetBundleExportJobsCommand, "NextToken", "NextToken", "MaxResults", "AssetBundleExportJobSummaryList");
