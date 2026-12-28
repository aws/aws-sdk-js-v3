// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeploymentSnapshotsCommand,
  ListDeploymentSnapshotsCommandInput,
  ListDeploymentSnapshotsCommandOutput,
} from "../commands/ListDeploymentSnapshotsCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeploymentSnapshots: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListDeploymentSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentSnapshotsCommandOutput, NonNullable<ListDeploymentSnapshotsCommandOutput["snapshots"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListDeploymentSnapshotsCommandInput,
  ListDeploymentSnapshotsCommandOutput,
  NonNullable<ListDeploymentSnapshotsCommandOutput["snapshots"]>[number]
>(NetworkSecurityManagerClient, ListDeploymentSnapshotsCommand, "nextToken", "nextToken", "maxResults", "snapshots");
