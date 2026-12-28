// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRepositoriesCommand,
  DescribeRepositoriesCommandInput,
  DescribeRepositoriesCommandOutput,
} from "../commands/DescribeRepositoriesCommand";
import { ECRClient } from "../ECRClient";
import type { ECRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRepositories: (
  config: ECRPaginationConfiguration,
  input: DescribeRepositoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRepositoriesCommandOutput, NonNullable<DescribeRepositoriesCommandOutput["repositories"]>[number]> = createPaginator<
  ECRPaginationConfiguration,
  DescribeRepositoriesCommandInput,
  DescribeRepositoriesCommandOutput,
  NonNullable<DescribeRepositoriesCommandOutput["repositories"]>[number]
>(ECRClient, DescribeRepositoriesCommand, "nextToken", "nextToken", "maxResults", "repositories");
