// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDbBackupsCommand,
  ListDbBackupsCommandInput,
  ListDbBackupsCommandOutput,
} from "../commands/ListDbBackupsCommand";
import { TimestreamInfluxDBClient } from "../TimestreamInfluxDBClient";
import type { TimestreamInfluxDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDbBackups: (
  config: TimestreamInfluxDBPaginationConfiguration,
  input: ListDbBackupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDbBackupsCommandOutput, NonNullable<ListDbBackupsCommandOutput["items"]>[number]> = createPaginator<
  TimestreamInfluxDBPaginationConfiguration,
  ListDbBackupsCommandInput,
  ListDbBackupsCommandOutput,
  NonNullable<ListDbBackupsCommandOutput["items"]>[number]
>(TimestreamInfluxDBClient, ListDbBackupsCommand, "nextToken", "nextToken", "maxResults", "items");
