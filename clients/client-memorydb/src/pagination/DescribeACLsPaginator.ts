// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeACLsCommand,
  DescribeACLsCommandInput,
  DescribeACLsCommandOutput,
} from "../commands/DescribeACLsCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeACLs: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeACLsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeACLsCommandOutput, NonNullable<DescribeACLsCommandOutput["ACLs"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeACLsCommandInput,
  DescribeACLsCommandOutput,
  NonNullable<DescribeACLsCommandOutput["ACLs"]>[number]
>(MemoryDBClient, DescribeACLsCommand, "NextToken", "NextToken", "MaxResults", "ACLs");
