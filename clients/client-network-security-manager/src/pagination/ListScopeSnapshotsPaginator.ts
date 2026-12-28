// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListScopeSnapshotsCommand,
  ListScopeSnapshotsCommandInput,
  ListScopeSnapshotsCommandOutput,
} from "../commands/ListScopeSnapshotsCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScopeSnapshots: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListScopeSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScopeSnapshotsCommandOutput, NonNullable<ListScopeSnapshotsCommandOutput["snapshots"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListScopeSnapshotsCommandInput,
  ListScopeSnapshotsCommandOutput,
  NonNullable<ListScopeSnapshotsCommandOutput["snapshots"]>[number]
>(NetworkSecurityManagerClient, ListScopeSnapshotsCommand, "nextToken", "nextToken", "maxResults", "snapshots");
