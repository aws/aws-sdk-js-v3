// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeUsersCommand,
  DescribeUsersCommandInput,
  DescribeUsersCommandOutput,
} from "../commands/DescribeUsersCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeUsers: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeUsersCommandOutput, NonNullable<DescribeUsersCommandOutput["Users"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeUsersCommandInput,
  DescribeUsersCommandOutput,
  NonNullable<DescribeUsersCommandOutput["Users"]>[number]
>(MemoryDBClient, DescribeUsersCommand, "NextToken", "NextToken", "MaxResults", "Users");
