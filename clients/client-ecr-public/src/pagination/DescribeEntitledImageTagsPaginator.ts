// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEntitledImageTagsCommand,
  DescribeEntitledImageTagsCommandInput,
  DescribeEntitledImageTagsCommandOutput,
} from "../commands/DescribeEntitledImageTagsCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEntitledImageTags: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribeEntitledImageTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEntitledImageTagsCommandOutput, NonNullable<DescribeEntitledImageTagsCommandOutput["imageTagDetails"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeEntitledImageTagsCommandInput,
  DescribeEntitledImageTagsCommandOutput,
  NonNullable<DescribeEntitledImageTagsCommandOutput["imageTagDetails"]>[number]
>(ECRPUBLICClient, DescribeEntitledImageTagsCommand, "nextToken", "nextToken", "maxResults", "imageTagDetails");
