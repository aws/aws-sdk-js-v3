// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterOperationsCommand,
  ListClusterOperationsCommandInput,
  ListClusterOperationsCommandOutput,
} from "../commands/ListClusterOperationsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterOperations: (
  config: SageMakerPaginationConfiguration,
  input: ListClusterOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterOperationsCommandOutput, NonNullable<ListClusterOperationsCommandOutput["ClusterOperationSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListClusterOperationsCommandInput,
  ListClusterOperationsCommandOutput,
  NonNullable<ListClusterOperationsCommandOutput["ClusterOperationSummaries"]>[number]
>(SageMakerClient, ListClusterOperationsCommand, "NextToken", "NextToken", "MaxResults", "ClusterOperationSummaries");
