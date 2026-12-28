// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListIndexedRecoveryPointsCommand,
  ListIndexedRecoveryPointsCommandInput,
  ListIndexedRecoveryPointsCommandOutput,
} from "../commands/ListIndexedRecoveryPointsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIndexedRecoveryPoints: (
  config: BackupPaginationConfiguration,
  input: ListIndexedRecoveryPointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIndexedRecoveryPointsCommandOutput, NonNullable<ListIndexedRecoveryPointsCommandOutput["IndexedRecoveryPoints"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListIndexedRecoveryPointsCommandInput,
  ListIndexedRecoveryPointsCommandOutput,
  NonNullable<ListIndexedRecoveryPointsCommandOutput["IndexedRecoveryPoints"]>[number]
>(BackupClient, ListIndexedRecoveryPointsCommand, "NextToken", "NextToken", "MaxResults", "IndexedRecoveryPoints");
