// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListRestoreTestingPlansCommand,
  ListRestoreTestingPlansCommandInput,
  ListRestoreTestingPlansCommandOutput,
} from "../commands/ListRestoreTestingPlansCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRestoreTestingPlans: (
  config: BackupPaginationConfiguration,
  input: ListRestoreTestingPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRestoreTestingPlansCommandOutput, NonNullable<ListRestoreTestingPlansCommandOutput["RestoreTestingPlans"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListRestoreTestingPlansCommandInput,
  ListRestoreTestingPlansCommandOutput,
  NonNullable<ListRestoreTestingPlansCommandOutput["RestoreTestingPlans"]>[number]
>(BackupClient, ListRestoreTestingPlansCommand, "NextToken", "NextToken", "MaxResults", "RestoreTestingPlans");
