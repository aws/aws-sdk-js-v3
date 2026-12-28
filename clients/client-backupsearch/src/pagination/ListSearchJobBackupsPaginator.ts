// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupSearchClient } from "../BackupSearchClient";
import {
  ListSearchJobBackupsCommand,
  ListSearchJobBackupsCommandInput,
  ListSearchJobBackupsCommandOutput,
} from "../commands/ListSearchJobBackupsCommand";
import type { BackupSearchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSearchJobBackups: (
  config: BackupSearchPaginationConfiguration,
  input: ListSearchJobBackupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSearchJobBackupsCommandOutput, NonNullable<ListSearchJobBackupsCommandOutput["Results"]>[number]> = createPaginator<
  BackupSearchPaginationConfiguration,
  ListSearchJobBackupsCommandInput,
  ListSearchJobBackupsCommandOutput,
  NonNullable<ListSearchJobBackupsCommandOutput["Results"]>[number]
>(BackupSearchClient, ListSearchJobBackupsCommand, "NextToken", "NextToken", "MaxResults", "Results");
