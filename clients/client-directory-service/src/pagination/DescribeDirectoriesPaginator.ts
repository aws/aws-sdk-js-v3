// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDirectoriesCommand,
  DescribeDirectoriesCommandInput,
  DescribeDirectoriesCommandOutput,
} from "../commands/DescribeDirectoriesCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDirectories: (
  config: DirectoryServicePaginationConfiguration,
  input: DescribeDirectoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDirectoriesCommandOutput, NonNullable<DescribeDirectoriesCommandOutput["DirectoryDescriptions"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  DescribeDirectoriesCommandInput,
  DescribeDirectoriesCommandOutput,
  NonNullable<DescribeDirectoriesCommandOutput["DirectoryDescriptions"]>[number]
>(DirectoryServiceClient, DescribeDirectoriesCommand, "NextToken", "NextToken", "Limit", "DirectoryDescriptions");
