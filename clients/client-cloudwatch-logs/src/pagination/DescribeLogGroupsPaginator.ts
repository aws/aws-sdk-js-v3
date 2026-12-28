// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  DescribeLogGroupsCommand,
  DescribeLogGroupsCommandInput,
  DescribeLogGroupsCommandOutput,
} from "../commands/DescribeLogGroupsCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLogGroups: (
  config: CloudWatchLogsPaginationConfiguration,
  input: DescribeLogGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLogGroupsCommandOutput, NonNullable<DescribeLogGroupsCommandOutput["logGroups"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  DescribeLogGroupsCommandInput,
  DescribeLogGroupsCommandOutput,
  NonNullable<DescribeLogGroupsCommandOutput["logGroups"]>[number]
>(CloudWatchLogsClient, DescribeLogGroupsCommand, "nextToken", "nextToken", "limit", "logGroups");
