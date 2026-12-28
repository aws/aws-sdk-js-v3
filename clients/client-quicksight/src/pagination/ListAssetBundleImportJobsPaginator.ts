// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetBundleImportJobsCommand,
  ListAssetBundleImportJobsCommandInput,
  ListAssetBundleImportJobsCommandOutput,
} from "../commands/ListAssetBundleImportJobsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetBundleImportJobs: (
  config: QuickSightPaginationConfiguration,
  input: ListAssetBundleImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetBundleImportJobsCommandOutput, NonNullable<ListAssetBundleImportJobsCommandOutput["AssetBundleImportJobSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListAssetBundleImportJobsCommandInput,
  ListAssetBundleImportJobsCommandOutput,
  NonNullable<ListAssetBundleImportJobsCommandOutput["AssetBundleImportJobSummaryList"]>[number]
>(QuickSightClient, ListAssetBundleImportJobsCommand, "NextToken", "NextToken", "MaxResults", "AssetBundleImportJobSummaryList");
