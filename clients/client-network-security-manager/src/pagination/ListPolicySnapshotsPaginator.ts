// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicySnapshotsCommand,
  ListPolicySnapshotsCommandInput,
  ListPolicySnapshotsCommandOutput,
} from "../commands/ListPolicySnapshotsCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicySnapshots: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListPolicySnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicySnapshotsCommandOutput, NonNullable<ListPolicySnapshotsCommandOutput["snapshots"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListPolicySnapshotsCommandInput,
  ListPolicySnapshotsCommandOutput,
  NonNullable<ListPolicySnapshotsCommandOutput["snapshots"]>[number]
>(NetworkSecurityManagerClient, ListPolicySnapshotsCommand, "nextToken", "nextToken", "maxResults", "snapshots");
