// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClustersCommand,
  ListClustersCommandInput,
  ListClustersCommandOutput,
} from "../commands/ListClustersCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusters: (
  config: ECSPaginationConfiguration,
  input: ListClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["clusterArns"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListClustersCommandInput,
  ListClustersCommandOutput,
  NonNullable<ListClustersCommandOutput["clusterArns"]>[number]
>(ECSClient, ListClustersCommand, "nextToken", "nextToken", "maxResults", "clusterArns");
