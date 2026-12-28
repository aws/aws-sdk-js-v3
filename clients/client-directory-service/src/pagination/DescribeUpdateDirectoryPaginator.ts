// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeUpdateDirectoryCommand,
  DescribeUpdateDirectoryCommandInput,
  DescribeUpdateDirectoryCommandOutput,
} from "../commands/DescribeUpdateDirectoryCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeUpdateDirectory: (
  config: DirectoryServicePaginationConfiguration,
  input: DescribeUpdateDirectoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeUpdateDirectoryCommandOutput, NonNullable<DescribeUpdateDirectoryCommandOutput["UpdateActivities"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  DescribeUpdateDirectoryCommandInput,
  DescribeUpdateDirectoryCommandOutput,
  NonNullable<DescribeUpdateDirectoryCommandOutput["UpdateActivities"]>[number]
>(DirectoryServiceClient, DescribeUpdateDirectoryCommand, "NextToken", "NextToken", "", "UpdateActivities");
