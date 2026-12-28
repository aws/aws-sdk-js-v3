// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDataSharesForProducerCommand,
  DescribeDataSharesForProducerCommandInput,
  DescribeDataSharesForProducerCommandOutput,
} from "../commands/DescribeDataSharesForProducerCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDataSharesForProducer: (
  config: RedshiftPaginationConfiguration,
  input: DescribeDataSharesForProducerCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDataSharesForProducerCommandOutput, NonNullable<DescribeDataSharesForProducerCommandOutput["DataShares"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeDataSharesForProducerCommandInput,
  DescribeDataSharesForProducerCommandOutput,
  NonNullable<DescribeDataSharesForProducerCommandOutput["DataShares"]>[number]
>(RedshiftClient, DescribeDataSharesForProducerCommand, "Marker", "Marker", "MaxRecords", "DataShares");
