// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListNodesCommandOutput, NonNullable<ListNodesCommandOutput["Nodes"]>[number]> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListNodesCommandInput,
  ListNodesCommandOutput,
  NonNullable<ListNodesCommandOutput["Nodes"]>[number]
>(BackupExternalClient, ListNodesCommand, "NextToken", "NextToken", "MaxResults", "Nodes");
