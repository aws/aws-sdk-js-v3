// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  GetScheduledQueryHistoryCommand,
  GetScheduledQueryHistoryCommandInput,
  GetScheduledQueryHistoryCommandOutput,
} from "../commands/GetScheduledQueryHistoryCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetScheduledQueryHistory: (
  config: CloudWatchLogsPaginationConfiguration,
  input: GetScheduledQueryHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetScheduledQueryHistoryCommandOutput, NonNullable<GetScheduledQueryHistoryCommandOutput["triggerHistory"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  GetScheduledQueryHistoryCommandInput,
  GetScheduledQueryHistoryCommandOutput,
  NonNullable<GetScheduledQueryHistoryCommandOutput["triggerHistory"]>[number]
>(CloudWatchLogsClient, GetScheduledQueryHistoryCommand, "nextToken", "nextToken", "maxResults", "triggerHistory");
