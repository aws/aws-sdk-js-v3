// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListScheduleGroupsCommand,
  ListScheduleGroupsCommandInput,
  ListScheduleGroupsCommandOutput,
} from "../commands/ListScheduleGroupsCommand";
import { SchedulerClient } from "../SchedulerClient";
import type { SchedulerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScheduleGroups: (
  config: SchedulerPaginationConfiguration,
  input: ListScheduleGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScheduleGroupsCommandOutput, NonNullable<ListScheduleGroupsCommandOutput["ScheduleGroups"]>[number]> = createPaginator<
  SchedulerPaginationConfiguration,
  ListScheduleGroupsCommandInput,
  ListScheduleGroupsCommandOutput,
  NonNullable<ListScheduleGroupsCommandOutput["ScheduleGroups"]>[number]
>(SchedulerClient, ListScheduleGroupsCommand, "NextToken", "NextToken", "MaxResults", "ScheduleGroups");
