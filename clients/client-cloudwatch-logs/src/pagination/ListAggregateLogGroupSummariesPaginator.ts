// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  ListAggregateLogGroupSummariesCommand,
  ListAggregateLogGroupSummariesCommandInput,
  ListAggregateLogGroupSummariesCommandOutput,
} from "../commands/ListAggregateLogGroupSummariesCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAggregateLogGroupSummaries: (
  config: CloudWatchLogsPaginationConfiguration,
  input: ListAggregateLogGroupSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAggregateLogGroupSummariesCommandOutput, NonNullable<ListAggregateLogGroupSummariesCommandOutput["aggregateLogGroupSummaries"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  ListAggregateLogGroupSummariesCommandInput,
  ListAggregateLogGroupSummariesCommandOutput,
  NonNullable<ListAggregateLogGroupSummariesCommandOutput["aggregateLogGroupSummaries"]>[number]
>(CloudWatchLogsClient, ListAggregateLogGroupSummariesCommand, "nextToken", "nextToken", "limit", "aggregateLogGroupSummaries");
