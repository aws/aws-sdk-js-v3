// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedNodesCommand,
  DescribeReservedNodesCommandInput,
  DescribeReservedNodesCommandOutput,
} from "../commands/DescribeReservedNodesCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedNodes: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeReservedNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedNodesCommandOutput, NonNullable<DescribeReservedNodesCommandOutput["ReservedNodes"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeReservedNodesCommandInput,
  DescribeReservedNodesCommandOutput,
  NonNullable<DescribeReservedNodesCommandOutput["ReservedNodes"]>[number]
>(MemoryDBClient, DescribeReservedNodesCommand, "NextToken", "NextToken", "MaxResults", "ReservedNodes");
