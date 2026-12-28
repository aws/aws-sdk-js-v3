// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitoringAlertHistoryCommand,
  ListMonitoringAlertHistoryCommandInput,
  ListMonitoringAlertHistoryCommandOutput,
} from "../commands/ListMonitoringAlertHistoryCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitoringAlertHistory: (
  config: SageMakerPaginationConfiguration,
  input: ListMonitoringAlertHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitoringAlertHistoryCommandOutput, NonNullable<ListMonitoringAlertHistoryCommandOutput["MonitoringAlertHistory"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListMonitoringAlertHistoryCommandInput,
  ListMonitoringAlertHistoryCommandOutput,
  NonNullable<ListMonitoringAlertHistoryCommandOutput["MonitoringAlertHistory"]>[number]
>(SageMakerClient, ListMonitoringAlertHistoryCommand, "NextToken", "NextToken", "MaxResults", "MonitoringAlertHistory");
