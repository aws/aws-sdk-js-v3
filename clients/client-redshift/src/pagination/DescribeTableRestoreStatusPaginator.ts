// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTableRestoreStatusCommand,
  DescribeTableRestoreStatusCommandInput,
  DescribeTableRestoreStatusCommandOutput,
} from "../commands/DescribeTableRestoreStatusCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTableRestoreStatus: (
  config: RedshiftPaginationConfiguration,
  input: DescribeTableRestoreStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTableRestoreStatusCommandOutput, NonNullable<DescribeTableRestoreStatusCommandOutput["TableRestoreStatusDetails"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeTableRestoreStatusCommandInput,
  DescribeTableRestoreStatusCommandOutput,
  NonNullable<DescribeTableRestoreStatusCommandOutput["TableRestoreStatusDetails"]>[number]
>(RedshiftClient, DescribeTableRestoreStatusCommand, "Marker", "Marker", "MaxRecords", "TableRestoreStatusDetails");
