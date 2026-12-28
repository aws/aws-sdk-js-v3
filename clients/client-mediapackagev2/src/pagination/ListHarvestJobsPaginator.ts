// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHarvestJobsCommand,
  ListHarvestJobsCommandInput,
  ListHarvestJobsCommandOutput,
} from "../commands/ListHarvestJobsCommand";
import { MediaPackageV2Client } from "../MediaPackageV2Client";
import type { MediaPackageV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHarvestJobs: (
  config: MediaPackageV2PaginationConfiguration,
  input: ListHarvestJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHarvestJobsCommandOutput, NonNullable<ListHarvestJobsCommandOutput["Items"]>[number]> = createPaginator<
  MediaPackageV2PaginationConfiguration,
  ListHarvestJobsCommandInput,
  ListHarvestJobsCommandOutput,
  NonNullable<ListHarvestJobsCommandOutput["Items"]>[number]
>(MediaPackageV2Client, ListHarvestJobsCommand, "NextToken", "NextToken", "MaxResults", "Items");
