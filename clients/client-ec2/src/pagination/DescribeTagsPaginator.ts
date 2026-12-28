// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTagsCommand,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
} from "../commands/DescribeTagsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTags: (
  config: EC2PaginationConfiguration,
  input: DescribeTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTagsCommandOutput, NonNullable<DescribeTagsCommandOutput["Tags"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
  NonNullable<DescribeTagsCommandOutput["Tags"]>[number]
>(EC2Client, DescribeTagsCommand, "NextToken", "NextToken", "MaxResults", "Tags");
