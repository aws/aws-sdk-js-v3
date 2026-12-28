// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSnapshotCopyConfigurationsCommand,
  ListSnapshotCopyConfigurationsCommandInput,
  ListSnapshotCopyConfigurationsCommandOutput,
} from "../commands/ListSnapshotCopyConfigurationsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSnapshotCopyConfigurations: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListSnapshotCopyConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSnapshotCopyConfigurationsCommandOutput, NonNullable<ListSnapshotCopyConfigurationsCommandOutput["snapshotCopyConfigurations"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListSnapshotCopyConfigurationsCommandInput,
  ListSnapshotCopyConfigurationsCommandOutput,
  NonNullable<ListSnapshotCopyConfigurationsCommandOutput["snapshotCopyConfigurations"]>[number]
>(RedshiftServerlessClient, ListSnapshotCopyConfigurationsCommand, "nextToken", "nextToken", "maxResults", "snapshotCopyConfigurations");
