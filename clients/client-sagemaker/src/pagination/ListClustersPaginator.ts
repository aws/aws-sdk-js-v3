// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClustersCommand,
  ListClustersCommandInput,
  ListClustersCommandOutput,
} from "../commands/ListClustersCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusters: (
  config: SageMakerPaginationConfiguration,
  input: ListClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["ClusterSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListClustersCommandInput,
  ListClustersCommandOutput,
  NonNullable<ListClustersCommandOutput["ClusterSummaries"]>[number]
>(SageMakerClient, ListClustersCommand, "NextToken", "NextToken", "MaxResults", "ClusterSummaries");
