// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListDisksCommandOutput> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListDisksCommandInput,
  ListDisksCommandOutput
>(BackupExternalClient, ListDisksCommand, "NextToken", "NextToken", "MaxResults");
