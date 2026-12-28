// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRuleSnapshotsCommand,
  ListRuleSnapshotsCommandInput,
  ListRuleSnapshotsCommandOutput,
} from "../commands/ListRuleSnapshotsCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuleSnapshots: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListRuleSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRuleSnapshotsCommandOutput, NonNullable<ListRuleSnapshotsCommandOutput["snapshots"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListRuleSnapshotsCommandInput,
  ListRuleSnapshotsCommandOutput,
  NonNullable<ListRuleSnapshotsCommandOutput["snapshots"]>[number]
>(NetworkSecurityManagerClient, ListRuleSnapshotsCommand, "nextToken", "nextToken", "maxResults", "snapshots");
