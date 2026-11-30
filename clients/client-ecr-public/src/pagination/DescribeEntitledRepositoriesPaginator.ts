// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  DescribeEntitledRepositoriesCommand,
  DescribeEntitledRepositoriesCommandInput,
  DescribeEntitledRepositoriesCommandOutput,
} from "../commands/DescribeEntitledRepositoriesCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEntitledRepositories: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribeEntitledRepositoriesCommandInput,
  ...rest: any[]
) => Paginator<DescribeEntitledRepositoriesCommandOutput> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeEntitledRepositoriesCommandInput,
  DescribeEntitledRepositoriesCommandOutput
>(ECRPUBLICClient, DescribeEntitledRepositoriesCommand, "nextToken", "nextToken", "maxResults");
