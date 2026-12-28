// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupExternalClient } from "../BackupExternalClient";
import { ListDisksCommand, ListDisksCommandInput, ListDisksCommandOutput } from "../commands/ListDisksCommand";
import type { BackupExternalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDisks: (
  config: BackupExternalPaginationConfiguration,
  input: ListDisksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDisksCommandOutput, NonNullable<ListDisksCommandOutput["Disks"]>[number]> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListDisksCommandInput,
  ListDisksCommandOutput,
  NonNullable<ListDisksCommandOutput["Disks"]>[number]
>(BackupExternalClient, ListDisksCommand, "NextToken", "NextToken", "MaxResults", "Disks");
