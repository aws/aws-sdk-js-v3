// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeUsageLimitsCommand,
  DescribeUsageLimitsCommandInput,
  DescribeUsageLimitsCommandOutput,
} from "../commands/DescribeUsageLimitsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeUsageLimits: (
  config: RedshiftPaginationConfiguration,
  input: DescribeUsageLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeUsageLimitsCommandOutput, NonNullable<DescribeUsageLimitsCommandOutput["UsageLimits"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeUsageLimitsCommandInput,
  DescribeUsageLimitsCommandOutput,
  NonNullable<DescribeUsageLimitsCommandOutput["UsageLimits"]>[number]
>(RedshiftClient, DescribeUsageLimitsCommand, "Marker", "Marker", "MaxRecords", "UsageLimits");
