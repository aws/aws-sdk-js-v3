// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListTelemetryQuerySessionsCommand,
  ListTelemetryQuerySessionsCommandInput,
  ListTelemetryQuerySessionsCommandOutput,
} from "../commands/ListTelemetryQuerySessionsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTelemetryQuerySessions: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListTelemetryQuerySessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTelemetryQuerySessionsCommandOutput, NonNullable<ListTelemetryQuerySessionsCommandOutput["sessions"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListTelemetryQuerySessionsCommandInput,
  ListTelemetryQuerySessionsCommandOutput,
  NonNullable<ListTelemetryQuerySessionsCommandOutput["sessions"]>[number]
>(CloudWatchOmniClient, ListTelemetryQuerySessionsCommand, "nextToken", "nextToken", "maxResults", "sessions");
