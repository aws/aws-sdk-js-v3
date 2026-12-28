// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  ListAnomaliesCommand,
  ListAnomaliesCommandInput,
  ListAnomaliesCommandOutput,
} from "../commands/ListAnomaliesCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnomalies: (
  config: CloudWatchLogsPaginationConfiguration,
  input: ListAnomaliesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnomaliesCommandOutput, NonNullable<ListAnomaliesCommandOutput["anomalies"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  ListAnomaliesCommandInput,
  ListAnomaliesCommandOutput,
  NonNullable<ListAnomaliesCommandOutput["anomalies"]>[number]
>(CloudWatchLogsClient, ListAnomaliesCommand, "nextToken", "nextToken", "limit", "anomalies");
