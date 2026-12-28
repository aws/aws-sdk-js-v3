// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListRecoveryPointsByResourceCommand,
  ListRecoveryPointsByResourceCommandInput,
  ListRecoveryPointsByResourceCommandOutput,
} from "../commands/ListRecoveryPointsByResourceCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecoveryPointsByResource: (
  config: BackupPaginationConfiguration,
  input: ListRecoveryPointsByResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecoveryPointsByResourceCommandOutput, NonNullable<ListRecoveryPointsByResourceCommandOutput["RecoveryPoints"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListRecoveryPointsByResourceCommandInput,
  ListRecoveryPointsByResourceCommandOutput,
  NonNullable<ListRecoveryPointsByResourceCommandOutput["RecoveryPoints"]>[number]
>(BackupClient, ListRecoveryPointsByResourceCommand, "NextToken", "NextToken", "MaxResults", "RecoveryPoints");
