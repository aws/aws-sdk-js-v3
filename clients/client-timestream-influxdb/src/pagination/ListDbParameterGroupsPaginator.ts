// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDbParameterGroupsCommand,
  ListDbParameterGroupsCommandInput,
  ListDbParameterGroupsCommandOutput,
} from "../commands/ListDbParameterGroupsCommand";
import { TimestreamInfluxDBClient } from "../TimestreamInfluxDBClient";
import type { TimestreamInfluxDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDbParameterGroups: (
  config: TimestreamInfluxDBPaginationConfiguration,
  input: ListDbParameterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDbParameterGroupsCommandOutput, NonNullable<ListDbParameterGroupsCommandOutput["items"]>[number]> = createPaginator<
  TimestreamInfluxDBPaginationConfiguration,
  ListDbParameterGroupsCommandInput,
  ListDbParameterGroupsCommandOutput,
  NonNullable<ListDbParameterGroupsCommandOutput["items"]>[number]
>(TimestreamInfluxDBClient, ListDbParameterGroupsCommand, "nextToken", "nextToken", "maxResults", "items");
