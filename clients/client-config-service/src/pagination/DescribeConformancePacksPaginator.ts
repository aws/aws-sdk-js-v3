// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeConformancePacksCommand,
  DescribeConformancePacksCommandInput,
  DescribeConformancePacksCommandOutput,
} from "../commands/DescribeConformancePacksCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeConformancePacks: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeConformancePacksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeConformancePacksCommandOutput, NonNullable<DescribeConformancePacksCommandOutput["ConformancePackDetails"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeConformancePacksCommandInput,
  DescribeConformancePacksCommandOutput,
  NonNullable<DescribeConformancePacksCommandOutput["ConformancePackDetails"]>[number]
>(ConfigServiceClient, DescribeConformancePacksCommand, "NextToken", "NextToken", "Limit", "ConformancePackDetails");
