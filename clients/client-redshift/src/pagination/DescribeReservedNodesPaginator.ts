// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedNodesCommand,
  DescribeReservedNodesCommandInput,
  DescribeReservedNodesCommandOutput,
} from "../commands/DescribeReservedNodesCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedNodes: (
  config: RedshiftPaginationConfiguration,
  input: DescribeReservedNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedNodesCommandOutput, NonNullable<DescribeReservedNodesCommandOutput["ReservedNodes"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeReservedNodesCommandInput,
  DescribeReservedNodesCommandOutput,
  NonNullable<DescribeReservedNodesCommandOutput["ReservedNodes"]>[number]
>(RedshiftClient, DescribeReservedNodesCommand, "Marker", "Marker", "MaxRecords", "ReservedNodes");
