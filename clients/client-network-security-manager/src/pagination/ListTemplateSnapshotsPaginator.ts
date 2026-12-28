// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplateSnapshotsCommand,
  ListTemplateSnapshotsCommandInput,
  ListTemplateSnapshotsCommandOutput,
} from "../commands/ListTemplateSnapshotsCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplateSnapshots: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListTemplateSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplateSnapshotsCommandOutput, NonNullable<ListTemplateSnapshotsCommandOutput["snapshots"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListTemplateSnapshotsCommandInput,
  ListTemplateSnapshotsCommandOutput,
  NonNullable<ListTemplateSnapshotsCommandOutput["snapshots"]>[number]
>(NetworkSecurityManagerClient, ListTemplateSnapshotsCommand, "nextToken", "nextToken", "maxResults", "snapshots");
