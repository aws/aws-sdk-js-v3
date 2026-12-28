// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListNodesCommand, ListNodesCommandInput, ListNodesCommandOutput } from "../commands/ListNodesCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNodes: (
  config: MediaLivePaginationConfiguration,
  input: ListNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNodesCommandOutput, NonNullable<ListNodesCommandOutput["Nodes"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListNodesCommandInput,
  ListNodesCommandOutput,
  NonNullable<ListNodesCommandOutput["Nodes"]>[number]
>(MediaLiveClient, ListNodesCommand, "NextToken", "NextToken", "MaxResults", "Nodes");
