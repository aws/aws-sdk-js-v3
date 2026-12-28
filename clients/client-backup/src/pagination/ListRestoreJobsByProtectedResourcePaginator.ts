// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListRestoreJobsByProtectedResourceCommand,
  ListRestoreJobsByProtectedResourceCommandInput,
  ListRestoreJobsByProtectedResourceCommandOutput,
} from "../commands/ListRestoreJobsByProtectedResourceCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRestoreJobsByProtectedResource: (
  config: BackupPaginationConfiguration,
  input: ListRestoreJobsByProtectedResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRestoreJobsByProtectedResourceCommandOutput, NonNullable<ListRestoreJobsByProtectedResourceCommandOutput["RestoreJobs"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListRestoreJobsByProtectedResourceCommandInput,
  ListRestoreJobsByProtectedResourceCommandOutput,
  NonNullable<ListRestoreJobsByProtectedResourceCommandOutput["RestoreJobs"]>[number]
>(BackupClient, ListRestoreJobsByProtectedResourceCommand, "NextToken", "NextToken", "MaxResults", "RestoreJobs");
