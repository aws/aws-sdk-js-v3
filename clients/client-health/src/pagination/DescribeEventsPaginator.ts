// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventsCommand,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
} from "../commands/DescribeEventsCommand";
import { HealthClient } from "../HealthClient";
import type { HealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEvents: (
  config: HealthPaginationConfiguration,
  input: DescribeEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventsCommandOutput, NonNullable<DescribeEventsCommandOutput["events"]>[number]> = createPaginator<
  HealthPaginationConfiguration,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
  NonNullable<DescribeEventsCommandOutput["events"]>[number]
>(HealthClient, DescribeEventsCommand, "nextToken", "nextToken", "maxResults", "events");
