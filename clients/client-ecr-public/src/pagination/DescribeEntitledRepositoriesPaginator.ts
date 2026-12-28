// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<DescribeEntitledRepositoriesCommandOutput, NonNullable<DescribeEntitledRepositoriesCommandOutput["repositories"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeEntitledRepositoriesCommandInput,
  DescribeEntitledRepositoriesCommandOutput,
  NonNullable<DescribeEntitledRepositoriesCommandOutput["repositories"]>[number]
>(ECRPUBLICClient, DescribeEntitledRepositoriesCommand, "nextToken", "nextToken", "maxResults", "repositories");
