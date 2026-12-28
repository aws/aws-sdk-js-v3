// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDataSharesCommand,
  DescribeDataSharesCommandInput,
  DescribeDataSharesCommandOutput,
} from "../commands/DescribeDataSharesCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDataShares: (
  config: RedshiftPaginationConfiguration,
  input: DescribeDataSharesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDataSharesCommandOutput, NonNullable<DescribeDataSharesCommandOutput["DataShares"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeDataSharesCommandInput,
  DescribeDataSharesCommandOutput,
  NonNullable<DescribeDataSharesCommandOutput["DataShares"]>[number]
>(RedshiftClient, DescribeDataSharesCommand, "Marker", "Marker", "MaxRecords", "DataShares");
