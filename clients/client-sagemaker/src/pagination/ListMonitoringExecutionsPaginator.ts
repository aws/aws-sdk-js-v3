// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitoringExecutionsCommand,
  ListMonitoringExecutionsCommandInput,
  ListMonitoringExecutionsCommandOutput,
} from "../commands/ListMonitoringExecutionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitoringExecutions: (
  config: SageMakerPaginationConfiguration,
  input: ListMonitoringExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitoringExecutionsCommandOutput, NonNullable<ListMonitoringExecutionsCommandOutput["MonitoringExecutionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListMonitoringExecutionsCommandInput,
  ListMonitoringExecutionsCommandOutput,
  NonNullable<ListMonitoringExecutionsCommandOutput["MonitoringExecutionSummaries"]>[number]
>(SageMakerClient, ListMonitoringExecutionsCommand, "NextToken", "NextToken", "MaxResults", "MonitoringExecutionSummaries");
