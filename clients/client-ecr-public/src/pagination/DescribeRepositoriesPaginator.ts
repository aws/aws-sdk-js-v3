// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRepositoriesCommand,
  DescribeRepositoriesCommandInput,
  DescribeRepositoriesCommandOutput,
} from "../commands/DescribeRepositoriesCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRepositories: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribeRepositoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRepositoriesCommandOutput, NonNullable<DescribeRepositoriesCommandOutput["repositories"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeRepositoriesCommandInput,
  DescribeRepositoriesCommandOutput,
  NonNullable<DescribeRepositoriesCommandOutput["repositories"]>[number]
>(ECRPUBLICClient, DescribeRepositoriesCommand, "nextToken", "nextToken", "maxResults", "repositories");
