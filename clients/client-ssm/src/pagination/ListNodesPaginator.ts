// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListNodesCommand, ListNodesCommandInput, ListNodesCommandOutput } from "../commands/ListNodesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNodes: (
  config: SSMPaginationConfiguration,
  input: ListNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNodesCommandOutput, NonNullable<ListNodesCommandOutput["Nodes"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListNodesCommandInput,
  ListNodesCommandOutput,
  NonNullable<ListNodesCommandOutput["Nodes"]>[number]
>(SSMClient, ListNodesCommand, "NextToken", "NextToken", "MaxResults", "Nodes");
