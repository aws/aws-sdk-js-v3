// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSharedDirectoriesCommand,
  DescribeSharedDirectoriesCommandInput,
  DescribeSharedDirectoriesCommandOutput,
} from "../commands/DescribeSharedDirectoriesCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSharedDirectories: (
  config: DirectoryServicePaginationConfiguration,
  input: DescribeSharedDirectoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSharedDirectoriesCommandOutput, NonNullable<DescribeSharedDirectoriesCommandOutput["SharedDirectories"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  DescribeSharedDirectoriesCommandInput,
  DescribeSharedDirectoriesCommandOutput,
  NonNullable<DescribeSharedDirectoriesCommandOutput["SharedDirectories"]>[number]
>(DirectoryServiceClient, DescribeSharedDirectoriesCommand, "NextToken", "NextToken", "Limit", "SharedDirectories");
