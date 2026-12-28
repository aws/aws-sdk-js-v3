// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import {
  DescribeJobQueuesCommand,
  DescribeJobQueuesCommandInput,
  DescribeJobQueuesCommandOutput,
} from "../commands/DescribeJobQueuesCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeJobQueues: (
  config: BatchPaginationConfiguration,
  input: DescribeJobQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeJobQueuesCommandOutput, NonNullable<DescribeJobQueuesCommandOutput["jobQueues"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  DescribeJobQueuesCommandInput,
  DescribeJobQueuesCommandOutput,
  NonNullable<DescribeJobQueuesCommandOutput["jobQueues"]>[number]
>(BatchClient, DescribeJobQueuesCommand, "nextToken", "nextToken", "maxResults", "jobQueues");
