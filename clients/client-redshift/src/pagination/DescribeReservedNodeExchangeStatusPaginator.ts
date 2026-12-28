// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedNodeExchangeStatusCommand,
  DescribeReservedNodeExchangeStatusCommandInput,
  DescribeReservedNodeExchangeStatusCommandOutput,
} from "../commands/DescribeReservedNodeExchangeStatusCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedNodeExchangeStatus: (
  config: RedshiftPaginationConfiguration,
  input: DescribeReservedNodeExchangeStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedNodeExchangeStatusCommandOutput, NonNullable<DescribeReservedNodeExchangeStatusCommandOutput["ReservedNodeExchangeStatusDetails"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeReservedNodeExchangeStatusCommandInput,
  DescribeReservedNodeExchangeStatusCommandOutput,
  NonNullable<DescribeReservedNodeExchangeStatusCommandOutput["ReservedNodeExchangeStatusDetails"]>[number]
>(RedshiftClient, DescribeReservedNodeExchangeStatusCommand, "Marker", "Marker", "MaxRecords", "ReservedNodeExchangeStatusDetails");
