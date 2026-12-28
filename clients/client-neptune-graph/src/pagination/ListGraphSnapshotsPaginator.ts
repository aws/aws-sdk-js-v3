// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGraphSnapshotsCommand,
  ListGraphSnapshotsCommandInput,
  ListGraphSnapshotsCommandOutput,
} from "../commands/ListGraphSnapshotsCommand";
import { NeptuneGraphClient } from "../NeptuneGraphClient";
import type { NeptuneGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGraphSnapshots: (
  config: NeptuneGraphPaginationConfiguration,
  input: ListGraphSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGraphSnapshotsCommandOutput, NonNullable<ListGraphSnapshotsCommandOutput["graphSnapshots"]>[number]> = createPaginator<
  NeptuneGraphPaginationConfiguration,
  ListGraphSnapshotsCommandInput,
  ListGraphSnapshotsCommandOutput,
  NonNullable<ListGraphSnapshotsCommandOutput["graphSnapshots"]>[number]
>(NeptuneGraphClient, ListGraphSnapshotsCommand, "nextToken", "nextToken", "maxResults", "graphSnapshots");
