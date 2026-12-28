// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitoringSchedulesCommand,
  ListMonitoringSchedulesCommandInput,
  ListMonitoringSchedulesCommandOutput,
} from "../commands/ListMonitoringSchedulesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitoringSchedules: (
  config: SageMakerPaginationConfiguration,
  input: ListMonitoringSchedulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitoringSchedulesCommandOutput, NonNullable<ListMonitoringSchedulesCommandOutput["MonitoringScheduleSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListMonitoringSchedulesCommandInput,
  ListMonitoringSchedulesCommandOutput,
  NonNullable<ListMonitoringSchedulesCommandOutput["MonitoringScheduleSummaries"]>[number]
>(SageMakerClient, ListMonitoringSchedulesCommand, "NextToken", "NextToken", "MaxResults", "MonitoringScheduleSummaries");
