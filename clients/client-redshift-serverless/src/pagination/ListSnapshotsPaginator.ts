// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSnapshotsCommand,
  ListSnapshotsCommandInput,
  ListSnapshotsCommandOutput,
} from "../commands/ListSnapshotsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSnapshots: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListSnapshotsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSnapshotsCommandOutput, NonNullable<ListSnapshotsCommandOutput["snapshots"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListSnapshotsCommandInput,
  ListSnapshotsCommandOutput,
  NonNullable<ListSnapshotsCommandOutput["snapshots"]>[number]
>(RedshiftServerlessClient, ListSnapshotsCommand, "nextToken", "nextToken", "maxResults", "snapshots");
