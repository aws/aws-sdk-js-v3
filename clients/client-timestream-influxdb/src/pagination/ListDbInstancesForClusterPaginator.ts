// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDbInstancesForClusterCommand,
  ListDbInstancesForClusterCommandInput,
  ListDbInstancesForClusterCommandOutput,
} from "../commands/ListDbInstancesForClusterCommand";
import { TimestreamInfluxDBClient } from "../TimestreamInfluxDBClient";
import type { TimestreamInfluxDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDbInstancesForCluster: (
  config: TimestreamInfluxDBPaginationConfiguration,
  input: ListDbInstancesForClusterCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDbInstancesForClusterCommandOutput, NonNullable<ListDbInstancesForClusterCommandOutput["items"]>[number]> = createPaginator<
  TimestreamInfluxDBPaginationConfiguration,
  ListDbInstancesForClusterCommandInput,
  ListDbInstancesForClusterCommandOutput,
  NonNullable<ListDbInstancesForClusterCommandOutput["items"]>[number]
>(TimestreamInfluxDBClient, ListDbInstancesForClusterCommand, "nextToken", "nextToken", "maxResults", "items");
