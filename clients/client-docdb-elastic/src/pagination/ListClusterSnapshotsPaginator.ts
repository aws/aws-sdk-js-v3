// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterSnapshotsCommand,
  ListClusterSnapshotsCommandInput,
  ListClusterSnapshotsCommandOutput,
} from "../commands/ListClusterSnapshotsCommand";
import { DocDBElasticClient } from "../DocDBElasticClient";
import type { DocDBElasticPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterSnapshots: (
  config: DocDBElasticPaginationConfiguration,
  input: ListClusterSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterSnapshotsCommandOutput, NonNullable<ListClusterSnapshotsCommandOutput["snapshots"]>[number]> = createPaginator<
  DocDBElasticPaginationConfiguration,
  ListClusterSnapshotsCommandInput,
  ListClusterSnapshotsCommandOutput,
  NonNullable<ListClusterSnapshotsCommandOutput["snapshots"]>[number]
>(DocDBElasticClient, ListClusterSnapshotsCommand, "nextToken", "nextToken", "maxResults", "snapshots");
