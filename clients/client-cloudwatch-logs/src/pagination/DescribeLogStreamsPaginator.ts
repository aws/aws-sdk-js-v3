// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  DescribeLogStreamsCommand,
  DescribeLogStreamsCommandInput,
  DescribeLogStreamsCommandOutput,
} from "../commands/DescribeLogStreamsCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLogStreams: (
  config: CloudWatchLogsPaginationConfiguration,
  input: DescribeLogStreamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLogStreamsCommandOutput, NonNullable<DescribeLogStreamsCommandOutput["logStreams"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  DescribeLogStreamsCommandInput,
  DescribeLogStreamsCommandOutput,
  NonNullable<DescribeLogStreamsCommandOutput["logStreams"]>[number]
>(CloudWatchLogsClient, DescribeLogStreamsCommand, "nextToken", "nextToken", "limit", "logStreams");
