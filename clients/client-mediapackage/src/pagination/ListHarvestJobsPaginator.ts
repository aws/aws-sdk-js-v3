// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHarvestJobsCommand,
  ListHarvestJobsCommandInput,
  ListHarvestJobsCommandOutput,
} from "../commands/ListHarvestJobsCommand";
import { MediaPackageClient } from "../MediaPackageClient";
import type { MediaPackagePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHarvestJobs: (
  config: MediaPackagePaginationConfiguration,
  input: ListHarvestJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHarvestJobsCommandOutput, NonNullable<ListHarvestJobsCommandOutput["HarvestJobs"]>[number]> = createPaginator<
  MediaPackagePaginationConfiguration,
  ListHarvestJobsCommandInput,
  ListHarvestJobsCommandOutput,
  NonNullable<ListHarvestJobsCommandOutput["HarvestJobs"]>[number]
>(MediaPackageClient, ListHarvestJobsCommand, "NextToken", "NextToken", "MaxResults", "HarvestJobs");
