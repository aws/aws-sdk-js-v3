// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchClient } from "../CloudWatchClient";
import {
  DescribeAlarmHistoryCommand,
  DescribeAlarmHistoryCommandInput,
  DescribeAlarmHistoryCommandOutput,
} from "../commands/DescribeAlarmHistoryCommand";
import type { CloudWatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAlarmHistory: (
  config: CloudWatchPaginationConfiguration,
  input: DescribeAlarmHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAlarmHistoryCommandOutput, NonNullable<DescribeAlarmHistoryCommandOutput["AlarmHistoryItems"]>[number]> = createPaginator<
  CloudWatchPaginationConfiguration,
  DescribeAlarmHistoryCommandInput,
  DescribeAlarmHistoryCommandOutput,
  NonNullable<DescribeAlarmHistoryCommandOutput["AlarmHistoryItems"]>[number]
>(CloudWatchClient, DescribeAlarmHistoryCommand, "NextToken", "NextToken", "MaxRecords", "AlarmHistoryItems");
