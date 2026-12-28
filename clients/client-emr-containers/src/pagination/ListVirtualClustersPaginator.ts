// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVirtualClustersCommand,
  ListVirtualClustersCommandInput,
  ListVirtualClustersCommandOutput,
} from "../commands/ListVirtualClustersCommand";
import { EMRContainersClient } from "../EMRContainersClient";
import type { EMRContainersPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVirtualClusters: (
  config: EMRContainersPaginationConfiguration,
  input: ListVirtualClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVirtualClustersCommandOutput, NonNullable<ListVirtualClustersCommandOutput["virtualClusters"]>[number]> = createPaginator<
  EMRContainersPaginationConfiguration,
  ListVirtualClustersCommandInput,
  ListVirtualClustersCommandOutput,
  NonNullable<ListVirtualClustersCommandOutput["virtualClusters"]>[number]
>(EMRContainersClient, ListVirtualClustersCommand, "nextToken", "nextToken", "maxResults", "virtualClusters");
