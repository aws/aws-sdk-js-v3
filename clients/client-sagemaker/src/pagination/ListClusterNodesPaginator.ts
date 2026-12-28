// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterNodesCommand,
  ListClusterNodesCommandInput,
  ListClusterNodesCommandOutput,
} from "../commands/ListClusterNodesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterNodes: (
  config: SageMakerPaginationConfiguration,
  input: ListClusterNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterNodesCommandOutput, NonNullable<ListClusterNodesCommandOutput["ClusterNodeSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListClusterNodesCommandInput,
  ListClusterNodesCommandOutput,
  NonNullable<ListClusterNodesCommandOutput["ClusterNodeSummaries"]>[number]
>(SageMakerClient, ListClusterNodesCommand, "NextToken", "NextToken", "MaxResults", "ClusterNodeSummaries");
