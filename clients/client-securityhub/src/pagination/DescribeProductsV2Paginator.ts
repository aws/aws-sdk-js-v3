// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeProductsV2Command,
  DescribeProductsV2CommandInput,
  DescribeProductsV2CommandOutput,
} from "../commands/DescribeProductsV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeProductsV2: (
  config: SecurityHubPaginationConfiguration,
  input: DescribeProductsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeProductsV2CommandOutput, NonNullable<DescribeProductsV2CommandOutput["ProductsV2"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  DescribeProductsV2CommandInput,
  DescribeProductsV2CommandOutput,
  NonNullable<DescribeProductsV2CommandOutput["ProductsV2"]>[number]
>(SecurityHubClient, DescribeProductsV2Command, "NextToken", "NextToken", "MaxResults", "ProductsV2");
