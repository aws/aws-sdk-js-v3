// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceSnapshotJobsCommand,
  ListResourceSnapshotJobsCommandInput,
  ListResourceSnapshotJobsCommandOutput,
} from "../commands/ListResourceSnapshotJobsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceSnapshotJobs: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListResourceSnapshotJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceSnapshotJobsCommandOutput, NonNullable<ListResourceSnapshotJobsCommandOutput["ResourceSnapshotJobSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListResourceSnapshotJobsCommandInput,
  ListResourceSnapshotJobsCommandOutput,
  NonNullable<ListResourceSnapshotJobsCommandOutput["ResourceSnapshotJobSummaries"]>[number]
>(PartnerCentralSellingClient, ListResourceSnapshotJobsCommand, "NextToken", "NextToken", "MaxResults", "ResourceSnapshotJobSummaries");
