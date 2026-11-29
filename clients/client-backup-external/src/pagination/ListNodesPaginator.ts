// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { BackupExternalClient } from "../BackupExternalClient";
import { ListNodesCommand, ListNodesCommandInput, ListNodesCommandOutput } from "../commands/ListNodesCommand";
import type { BackupExternalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNodes: (
  config: BackupExternalPaginationConfiguration,
  input: ListNodesCommandInput,
  ...rest: any[]
) => Paginator<ListNodesCommandOutput> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListNodesCommandInput,
  ListNodesCommandOutput
>(BackupExternalClient, ListNodesCommand, "NextToken", "NextToken", "MaxResults");
