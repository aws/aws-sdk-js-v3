// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AutoScalingClient } from "../AutoScalingClient";
import {
  DescribeTagsCommand,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
} from "../commands/DescribeTagsCommand";
import type { AutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTags: (
  config: AutoScalingPaginationConfiguration,
  input: DescribeTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTagsCommandOutput, NonNullable<DescribeTagsCommandOutput["Tags"]>[number]> = createPaginator<
  AutoScalingPaginationConfiguration,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
  NonNullable<DescribeTagsCommandOutput["Tags"]>[number]
>(AutoScalingClient, DescribeTagsCommand, "NextToken", "NextToken", "MaxRecords", "Tags");
