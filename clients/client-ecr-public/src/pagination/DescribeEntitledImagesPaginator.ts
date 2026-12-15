// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  DescribeEntitledImagesCommand,
  DescribeEntitledImagesCommandInput,
  DescribeEntitledImagesCommandOutput,
} from "../commands/DescribeEntitledImagesCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEntitledImages: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribeEntitledImagesCommandInput,
  ...rest: any[]
) => Paginator<DescribeEntitledImagesCommandOutput> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeEntitledImagesCommandInput,
  DescribeEntitledImagesCommandOutput
>(ECRPUBLICClient, DescribeEntitledImagesCommand, "nextToken", "nextToken", "maxResults");
