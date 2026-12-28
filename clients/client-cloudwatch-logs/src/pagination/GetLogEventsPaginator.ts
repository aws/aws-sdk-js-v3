// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  GetLogEventsCommand,
  GetLogEventsCommandInput,
  GetLogEventsCommandOutput,
} from "../commands/GetLogEventsCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetLogEvents: (
  config: CloudWatchLogsPaginationConfiguration,
  input: GetLogEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetLogEventsCommandOutput, NonNullable<GetLogEventsCommandOutput["events"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  GetLogEventsCommandInput,
  GetLogEventsCommandOutput,
  NonNullable<GetLogEventsCommandOutput["events"]>[number]
>(CloudWatchLogsClient, GetLogEventsCommand, "nextToken", "nextForwardToken", "limit", "events");
