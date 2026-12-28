// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListRestoreTestingSelectionsCommand,
  ListRestoreTestingSelectionsCommandInput,
  ListRestoreTestingSelectionsCommandOutput,
} from "../commands/ListRestoreTestingSelectionsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRestoreTestingSelections: (
  config: BackupPaginationConfiguration,
  input: ListRestoreTestingSelectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRestoreTestingSelectionsCommandOutput, NonNullable<ListRestoreTestingSelectionsCommandOutput["RestoreTestingSelections"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListRestoreTestingSelectionsCommandInput,
  ListRestoreTestingSelectionsCommandOutput,
  NonNullable<ListRestoreTestingSelectionsCommandOutput["RestoreTestingSelections"]>[number]
>(BackupClient, ListRestoreTestingSelectionsCommand, "NextToken", "NextToken", "MaxResults", "RestoreTestingSelections");
