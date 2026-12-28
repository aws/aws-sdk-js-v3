// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListRecoveryPointsByLegalHoldCommand,
  ListRecoveryPointsByLegalHoldCommandInput,
  ListRecoveryPointsByLegalHoldCommandOutput,
} from "../commands/ListRecoveryPointsByLegalHoldCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecoveryPointsByLegalHold: (
  config: BackupPaginationConfiguration,
  input: ListRecoveryPointsByLegalHoldCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecoveryPointsByLegalHoldCommandOutput, NonNullable<ListRecoveryPointsByLegalHoldCommandOutput["RecoveryPoints"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListRecoveryPointsByLegalHoldCommandInput,
  ListRecoveryPointsByLegalHoldCommandOutput,
  NonNullable<ListRecoveryPointsByLegalHoldCommandOutput["RecoveryPoints"]>[number]
>(BackupClient, ListRecoveryPointsByLegalHoldCommand, "NextToken", "NextToken", "MaxResults", "RecoveryPoints");
