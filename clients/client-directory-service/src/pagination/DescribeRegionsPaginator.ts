// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRegionsCommand,
  DescribeRegionsCommandInput,
  DescribeRegionsCommandOutput,
} from "../commands/DescribeRegionsCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRegions: (
  config: DirectoryServicePaginationConfiguration,
  input: DescribeRegionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRegionsCommandOutput, NonNullable<DescribeRegionsCommandOutput["RegionsDescription"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  DescribeRegionsCommandInput,
  DescribeRegionsCommandOutput,
  NonNullable<DescribeRegionsCommandOutput["RegionsDescription"]>[number]
>(DirectoryServiceClient, DescribeRegionsCommand, "NextToken", "NextToken", "", "RegionsDescription");
