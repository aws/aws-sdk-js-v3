// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDbInstancesCommand,
  ListDbInstancesCommandInput,
  ListDbInstancesCommandOutput,
} from "../commands/ListDbInstancesCommand";
import { TimestreamInfluxDBClient } from "../TimestreamInfluxDBClient";
import type { TimestreamInfluxDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDbInstances: (
  config: TimestreamInfluxDBPaginationConfiguration,
  input: ListDbInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDbInstancesCommandOutput, NonNullable<ListDbInstancesCommandOutput["items"]>[number]> = createPaginator<
  TimestreamInfluxDBPaginationConfiguration,
  ListDbInstancesCommandInput,
  ListDbInstancesCommandOutput,
  NonNullable<ListDbInstancesCommandOutput["items"]>[number]
>(TimestreamInfluxDBClient, ListDbInstancesCommand, "nextToken", "nextToken", "maxResults", "items");
