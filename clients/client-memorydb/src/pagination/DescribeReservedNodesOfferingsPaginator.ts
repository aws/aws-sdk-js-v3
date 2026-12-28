// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedNodesOfferingsCommand,
  DescribeReservedNodesOfferingsCommandInput,
  DescribeReservedNodesOfferingsCommandOutput,
} from "../commands/DescribeReservedNodesOfferingsCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedNodesOfferings: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeReservedNodesOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedNodesOfferingsCommandOutput, NonNullable<DescribeReservedNodesOfferingsCommandOutput["ReservedNodesOfferings"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeReservedNodesOfferingsCommandInput,
  DescribeReservedNodesOfferingsCommandOutput,
  NonNullable<DescribeReservedNodesOfferingsCommandOutput["ReservedNodesOfferings"]>[number]
>(MemoryDBClient, DescribeReservedNodesOfferingsCommand, "NextToken", "NextToken", "MaxResults", "ReservedNodesOfferings");
