// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventsCommand,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
} from "../commands/DescribeEventsCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEvents: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventsCommandOutput, NonNullable<DescribeEventsCommandOutput["Events"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
  NonNullable<DescribeEventsCommandOutput["Events"]>[number]
>(MemoryDBClient, DescribeEventsCommand, "NextToken", "NextToken", "MaxResults", "Events");
