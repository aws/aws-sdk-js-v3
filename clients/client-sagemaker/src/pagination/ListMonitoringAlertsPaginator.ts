// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitoringAlertsCommand,
  ListMonitoringAlertsCommandInput,
  ListMonitoringAlertsCommandOutput,
} from "../commands/ListMonitoringAlertsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitoringAlerts: (
  config: SageMakerPaginationConfiguration,
  input: ListMonitoringAlertsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitoringAlertsCommandOutput, NonNullable<ListMonitoringAlertsCommandOutput["MonitoringAlertSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListMonitoringAlertsCommandInput,
  ListMonitoringAlertsCommandOutput,
  NonNullable<ListMonitoringAlertsCommandOutput["MonitoringAlertSummaries"]>[number]
>(SageMakerClient, ListMonitoringAlertsCommand, "NextToken", "NextToken", "MaxResults", "MonitoringAlertSummaries");
