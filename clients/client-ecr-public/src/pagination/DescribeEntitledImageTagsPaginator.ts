// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeEntitledImageTagsCommandOutput> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeEntitledImageTagsCommandInput,
  DescribeEntitledImageTagsCommandOutput
>(ECRPUBLICClient, DescribeEntitledImageTagsCommand, "nextToken", "nextToken", "maxResults");
