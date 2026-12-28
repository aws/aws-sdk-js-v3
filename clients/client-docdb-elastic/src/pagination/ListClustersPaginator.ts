// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClustersCommand,
  ListClustersCommandInput,
  ListClustersCommandOutput,
} from "../commands/ListClustersCommand";
import { DocDBElasticClient } from "../DocDBElasticClient";
import type { DocDBElasticPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusters: (
  config: DocDBElasticPaginationConfiguration,
  input: ListClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["clusters"]>[number]> = createPaginator<
  DocDBElasticPaginationConfiguration,
  ListClustersCommandInput,
  ListClustersCommandOutput,
  NonNullable<ListClustersCommandOutput["clusters"]>[number]
>(DocDBElasticClient, ListClustersCommand, "nextToken", "nextToken", "maxResults", "clusters");
