// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeServiceUpdatesCommand,
  DescribeServiceUpdatesCommandInput,
  DescribeServiceUpdatesCommandOutput,
} from "../commands/DescribeServiceUpdatesCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeServiceUpdates: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeServiceUpdatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeServiceUpdatesCommandOutput, NonNullable<DescribeServiceUpdatesCommandOutput["ServiceUpdates"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeServiceUpdatesCommandInput,
  DescribeServiceUpdatesCommandOutput,
  NonNullable<DescribeServiceUpdatesCommandOutput["ServiceUpdates"]>[number]
>(MemoryDBClient, DescribeServiceUpdatesCommand, "NextToken", "NextToken", "MaxResults", "ServiceUpdates");
