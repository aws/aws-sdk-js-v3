// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeScheduleCommand,
  DescribeScheduleCommandInput,
  DescribeScheduleCommandOutput,
} from "../commands/DescribeScheduleCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSchedule: (
  config: MediaLivePaginationConfiguration,
  input: DescribeScheduleCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScheduleCommandOutput, NonNullable<DescribeScheduleCommandOutput["ScheduleActions"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  DescribeScheduleCommandInput,
  DescribeScheduleCommandOutput,
  NonNullable<DescribeScheduleCommandOutput["ScheduleActions"]>[number]
>(MediaLiveClient, DescribeScheduleCommand, "NextToken", "NextToken", "MaxResults", "ScheduleActions");
