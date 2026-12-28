// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  DescribeDestinationsCommand,
  DescribeDestinationsCommandInput,
  DescribeDestinationsCommandOutput,
} from "../commands/DescribeDestinationsCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDestinations: (
  config: CloudWatchLogsPaginationConfiguration,
  input: DescribeDestinationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDestinationsCommandOutput, NonNullable<DescribeDestinationsCommandOutput["destinations"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  DescribeDestinationsCommandInput,
  DescribeDestinationsCommandOutput,
  NonNullable<DescribeDestinationsCommandOutput["destinations"]>[number]
>(CloudWatchLogsClient, DescribeDestinationsCommand, "nextToken", "nextToken", "limit", "destinations");
