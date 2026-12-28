// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  ListLogAnomalyDetectorsCommand,
  ListLogAnomalyDetectorsCommandInput,
  ListLogAnomalyDetectorsCommandOutput,
} from "../commands/ListLogAnomalyDetectorsCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLogAnomalyDetectors: (
  config: CloudWatchLogsPaginationConfiguration,
  input: ListLogAnomalyDetectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLogAnomalyDetectorsCommandOutput, NonNullable<ListLogAnomalyDetectorsCommandOutput["anomalyDetectors"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  ListLogAnomalyDetectorsCommandInput,
  ListLogAnomalyDetectorsCommandOutput,
  NonNullable<ListLogAnomalyDetectorsCommandOutput["anomalyDetectors"]>[number]
>(CloudWatchLogsClient, ListLogAnomalyDetectorsCommand, "nextToken", "nextToken", "limit", "anomalyDetectors");
