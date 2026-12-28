// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  GetTelemetryQueryResultsCommand,
  GetTelemetryQueryResultsCommandInput,
  GetTelemetryQueryResultsCommandOutput,
} from "../commands/GetTelemetryQueryResultsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTelemetryQueryResults: (
  config: CloudWatchOmniPaginationConfiguration,
  input: GetTelemetryQueryResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTelemetryQueryResultsCommandOutput, NonNullable<GetTelemetryQueryResultsCommandOutput["rows"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  GetTelemetryQueryResultsCommandInput,
  GetTelemetryQueryResultsCommandOutput,
  NonNullable<GetTelemetryQueryResultsCommandOutput["rows"]>[number]
>(CloudWatchOmniClient, GetTelemetryQueryResultsCommand, "nextToken", "nextToken", "maxResults", "rows");
