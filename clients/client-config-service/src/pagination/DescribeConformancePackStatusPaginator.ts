// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeConformancePackStatusCommand,
  DescribeConformancePackStatusCommandInput,
  DescribeConformancePackStatusCommandOutput,
} from "../commands/DescribeConformancePackStatusCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeConformancePackStatus: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeConformancePackStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeConformancePackStatusCommandOutput, NonNullable<DescribeConformancePackStatusCommandOutput["ConformancePackStatusDetails"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeConformancePackStatusCommandInput,
  DescribeConformancePackStatusCommandOutput,
  NonNullable<DescribeConformancePackStatusCommandOutput["ConformancePackStatusDetails"]>[number]
>(ConfigServiceClient, DescribeConformancePackStatusCommand, "NextToken", "NextToken", "Limit", "ConformancePackStatusDetails");
