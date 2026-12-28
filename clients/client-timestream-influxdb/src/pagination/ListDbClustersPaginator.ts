// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDbClustersCommand,
  ListDbClustersCommandInput,
  ListDbClustersCommandOutput,
} from "../commands/ListDbClustersCommand";
import { TimestreamInfluxDBClient } from "../TimestreamInfluxDBClient";
import type { TimestreamInfluxDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDbClusters: (
  config: TimestreamInfluxDBPaginationConfiguration,
  input: ListDbClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDbClustersCommandOutput, NonNullable<ListDbClustersCommandOutput["items"]>[number]> = createPaginator<
  TimestreamInfluxDBPaginationConfiguration,
  ListDbClustersCommandInput,
  ListDbClustersCommandOutput,
  NonNullable<ListDbClustersCommandOutput["items"]>[number]
>(TimestreamInfluxDBClient, ListDbClustersCommand, "nextToken", "nextToken", "maxResults", "items");
