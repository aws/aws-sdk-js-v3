// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  ListLogGroupsForQueryCommand,
  ListLogGroupsForQueryCommandInput,
  ListLogGroupsForQueryCommandOutput,
} from "../commands/ListLogGroupsForQueryCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLogGroupsForQuery: (
  config: CloudWatchLogsPaginationConfiguration,
  input: ListLogGroupsForQueryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLogGroupsForQueryCommandOutput, NonNullable<ListLogGroupsForQueryCommandOutput["logGroupIdentifiers"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  ListLogGroupsForQueryCommandInput,
  ListLogGroupsForQueryCommandOutput,
  NonNullable<ListLogGroupsForQueryCommandOutput["logGroupIdentifiers"]>[number]
>(CloudWatchLogsClient, ListLogGroupsForQueryCommand, "nextToken", "nextToken", "maxResults", "logGroupIdentifiers");
