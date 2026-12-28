// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImageTagsCommand,
  DescribeImageTagsCommandInput,
  DescribeImageTagsCommandOutput,
} from "../commands/DescribeImageTagsCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImageTags: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribeImageTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImageTagsCommandOutput, NonNullable<DescribeImageTagsCommandOutput["imageTagDetails"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeImageTagsCommandInput,
  DescribeImageTagsCommandOutput,
  NonNullable<DescribeImageTagsCommandOutput["imageTagDetails"]>[number]
>(ECRPUBLICClient, DescribeImageTagsCommand, "nextToken", "nextToken", "maxResults", "imageTagDetails");
