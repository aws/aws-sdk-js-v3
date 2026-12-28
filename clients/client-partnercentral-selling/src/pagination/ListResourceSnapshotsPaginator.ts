// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceSnapshotsCommand,
  ListResourceSnapshotsCommandInput,
  ListResourceSnapshotsCommandOutput,
} from "../commands/ListResourceSnapshotsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceSnapshots: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListResourceSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceSnapshotsCommandOutput, NonNullable<ListResourceSnapshotsCommandOutput["ResourceSnapshotSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListResourceSnapshotsCommandInput,
  ListResourceSnapshotsCommandOutput,
  NonNullable<ListResourceSnapshotsCommandOutput["ResourceSnapshotSummaries"]>[number]
>(PartnerCentralSellingClient, ListResourceSnapshotsCommand, "NextToken", "NextToken", "MaxResults", "ResourceSnapshotSummaries");
