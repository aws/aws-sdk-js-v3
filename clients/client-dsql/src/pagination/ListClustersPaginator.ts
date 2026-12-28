// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClustersCommand,
  ListClustersCommandInput,
  ListClustersCommandOutput,
} from "../commands/ListClustersCommand";
import { DSQLClient } from "../DSQLClient";
import type { DSQLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusters: (
  config: DSQLPaginationConfiguration,
  input: ListClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["clusters"]>[number]> = createPaginator<
  DSQLPaginationConfiguration,
  ListClustersCommandInput,
  ListClustersCommandOutput,
  NonNullable<ListClustersCommandOutput["clusters"]>[number]
>(DSQLClient, ListClustersCommand, "nextToken", "nextToken", "maxResults", "clusters");
