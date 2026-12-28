// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeUsersCommand,
  DescribeUsersCommandInput,
  DescribeUsersCommandOutput,
} from "../commands/DescribeUsersCommand";
import { WorkDocsClient } from "../WorkDocsClient";
import type { WorkDocsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeUsers: (
  config: WorkDocsPaginationConfiguration,
  input: DescribeUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeUsersCommandOutput, NonNullable<DescribeUsersCommandOutput["Users"]>[number]> = createPaginator<
  WorkDocsPaginationConfiguration,
  DescribeUsersCommandInput,
  DescribeUsersCommandOutput,
  NonNullable<DescribeUsersCommandOutput["Users"]>[number]
>(WorkDocsClient, DescribeUsersCommand, "Marker", "Marker", "Limit", "Users");
