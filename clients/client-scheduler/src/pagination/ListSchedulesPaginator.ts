// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSchedulesCommand,
  ListSchedulesCommandInput,
  ListSchedulesCommandOutput,
} from "../commands/ListSchedulesCommand";
import { SchedulerClient } from "../SchedulerClient";
import type { SchedulerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchedules: (
  config: SchedulerPaginationConfiguration,
  input: ListSchedulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchedulesCommandOutput, NonNullable<ListSchedulesCommandOutput["Schedules"]>[number]> = createPaginator<
  SchedulerPaginationConfiguration,
  ListSchedulesCommandInput,
  ListSchedulesCommandOutput,
  NonNullable<ListSchedulesCommandOutput["Schedules"]>[number]
>(SchedulerClient, ListSchedulesCommand, "NextToken", "NextToken", "MaxResults", "Schedules");
