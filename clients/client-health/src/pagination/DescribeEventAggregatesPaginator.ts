// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventAggregatesCommand,
  DescribeEventAggregatesCommandInput,
  DescribeEventAggregatesCommandOutput,
} from "../commands/DescribeEventAggregatesCommand";
import { HealthClient } from "../HealthClient";
import type { HealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEventAggregates: (
  config: HealthPaginationConfiguration,
  input: DescribeEventAggregatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventAggregatesCommandOutput, NonNullable<DescribeEventAggregatesCommandOutput["eventAggregates"]>[number]> = createPaginator<
  HealthPaginationConfiguration,
  DescribeEventAggregatesCommandInput,
  DescribeEventAggregatesCommandOutput,
  NonNullable<DescribeEventAggregatesCommandOutput["eventAggregates"]>[number]
>(HealthClient, DescribeEventAggregatesCommand, "nextToken", "nextToken", "maxResults", "eventAggregates");
