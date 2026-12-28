// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDataSharesForConsumerCommand,
  DescribeDataSharesForConsumerCommandInput,
  DescribeDataSharesForConsumerCommandOutput,
} from "../commands/DescribeDataSharesForConsumerCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDataSharesForConsumer: (
  config: RedshiftPaginationConfiguration,
  input: DescribeDataSharesForConsumerCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDataSharesForConsumerCommandOutput, NonNullable<DescribeDataSharesForConsumerCommandOutput["DataShares"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeDataSharesForConsumerCommandInput,
  DescribeDataSharesForConsumerCommandOutput,
  NonNullable<DescribeDataSharesForConsumerCommandOutput["DataShares"]>[number]
>(RedshiftClient, DescribeDataSharesForConsumerCommand, "Marker", "Marker", "MaxRecords", "DataShares");
