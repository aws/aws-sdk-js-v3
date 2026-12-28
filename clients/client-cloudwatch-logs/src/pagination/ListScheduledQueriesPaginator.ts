// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  ListScheduledQueriesCommand,
  ListScheduledQueriesCommandInput,
  ListScheduledQueriesCommandOutput,
} from "../commands/ListScheduledQueriesCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScheduledQueries: (
  config: CloudWatchLogsPaginationConfiguration,
  input: ListScheduledQueriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScheduledQueriesCommandOutput, NonNullable<ListScheduledQueriesCommandOutput["scheduledQueries"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  ListScheduledQueriesCommandInput,
  ListScheduledQueriesCommandOutput,
  NonNullable<ListScheduledQueriesCommandOutput["scheduledQueries"]>[number]
>(CloudWatchLogsClient, ListScheduledQueriesCommand, "nextToken", "nextToken", "maxResults", "scheduledQueries");
